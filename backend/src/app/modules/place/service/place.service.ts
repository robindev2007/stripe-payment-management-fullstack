import {
  AdminApprovalStatus,
  Categories,
  FAQ,
  OpeningHour,
  Place,
  PlaceType,
} from "@prisma/client";
import { StatusCodes } from "http-status-codes";
import AppError from "../../../../errors/appError";
import QueryBuilder from "../../../../queryEngine/QueryBuilder";
import constructUrlAndImageUploaderUtil from "../../../../utils/constructCloudinaryUrlAndUploadImage";
import {
  deleteMultipleFile,
  deleteSingleFile,
} from "../../../../utils/deleteFile";
import prisma from "../../../../utils/prisma.utils";
import { deleteFileByUrl } from "../../../../utils/unlinkExistingFile";
import { searchArray } from "../constant/place.constant";
import { PlaceRepository } from "../repository/place.repository";

// ** Get all places from db
const getAllPlacesFromDb = async (query?: Record<string, any>) => {
  // Define which fields are array fields
  const arrayFields = ["category", "placeType", "highlights"];
  const searchableFields = [...searchArray, ...arrayFields];

  const queryBuilder = new QueryBuilder(
    prisma.place,
    query as Record<string, any>,
  );

  const places = await queryBuilder
    .search(searchableFields, arrayFields)
    .filter(arrayFields)
    .sort()
    .paginate()
    .fields()
    .execute();

  const meta = await queryBuilder.countTotal();

  return {
    meta,
    result: places,
  };
};

// ** Get user added places from db
const getUserAddedPlaces = async (
  userId: string,
  query: Record<string, any> = {},
) => {
  const queryBuilder = new QueryBuilder(prisma.place, {
    userId,
    ...query,
  });
  const places = await queryBuilder.filter().paginate().execute();

  const meta = await queryBuilder.countTotal();

  return {
    meta,
    result: places,
  };
};

// ** Get all cities listed on the db
const getAllCitiesFromDb = async () => {
  const cities = await PlaceRepository.getPlacesByCities();
  return cities;
};

// ** Get all countries listed on the db
const getAllCountriesFromDB = async () => {
  const countries = await PlaceRepository.getAllPlacesByCountries();
  return countries;
};

// ** Get all categories listed on the db
const getAllCategoriesFromDB = async () => {
  const categories = await PlaceRepository.getAllCategories();
  return categories;
};

// ** Get all places stats
const getAllPlacesStatsFromDb = async () => {
  const placeStats = await PlaceRepository.getAllPlaceStats();
  return placeStats;
};

const getAdminApprovalPlaceFromDb = async (query: Record<string, any>) => {
  const adminStatusQuery = query as {
    status: AdminApprovalStatus;
  };

  if (
    !adminStatusQuery.status ||
    !Object.values(AdminApprovalStatus).includes(adminStatusQuery.status)
  ) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "Admin approval status is required ~ must be one of 'WAITING_FOR_APPROVAL' 'HOLD' 'APPROVED' or 'REJECT'",
    );
  }

  const page = Number(query?.page) || 1;
  const limit = Number(query?.limit) || 10;
  const skip = Number(page - 1) * limit || 0;

  // Get the total count of orders (not limited by pagination)
  const totalCount = await prisma.place.count({
    where: {
      adminApproval: adminStatusQuery.status,
    },
  });

  // Calculate totalPages for pagination
  const totalPages = Math.ceil(totalCount / limit);

  const places = await PlaceRepository.adminApprovalCollection(
    adminStatusQuery.status,
    limit,
    skip,
  );

  // pagination return data schema
  const paginationSchema = {
    meta: {
      totalCount,
      totalPages,
      page,
      limit,
    },
    result: places,
  };

  return paginationSchema;
};

// ** Get place by the Id
const getPlaceById = async (id: string) => {
  const result = await PlaceRepository.getPlaceFromDbById(id);
  return result;
};

// ** Creating a place
const createPlaceIntoDB = async (
  files: Express.Multer.File[],
  userId: string,
  payload: Place & { openingHours: OpeningHour[]; faq: FAQ[] },
) => {
  let { openingHours, faq, city, country, ...rest } = payload;

  // ** Injecting user ~ it will be `ADMIN` | `SUPER_ADMIN`
  rest.userId = userId;

  // ** Handle both array and object formats from Multer
  const filesArray = Array.isArray(files) ? files : Object.values(files).flat();

  await Promise.all(
    filesArray.map(async (file) => {
      const uploadUrl = await constructUrlAndImageUploaderUtil(
        file as Express.Multer.File,
        `places/${(file as Express.Multer.File).fieldname}`,
      );

      switch ((file as Express.Multer.File).fieldname) {
        case "item-image":
          rest.itemImages = uploadUrl;
          break;
        case "featured-image":
          rest.featuredImage = uploadUrl;
          break;
        case "gallery-images":
          rest.galleryImages = rest.galleryImages || [];
          rest.galleryImages.push(uploadUrl);
          break;
      }
    }),
  );

  if (openingHours.length !== 7) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "Exactly 7 opening hours are required",
    );
  }
  const dayNames = openingHours.map((oh) => oh.dayName);

  if (new Set(dayNames).size !== 7) {
    throw new AppError(StatusCodes.BAD_REQUEST, "All days must be unique");
  }

  let countryLowerCase = country.toLowerCase();
  let cityLowerCase = city.toLowerCase();

  const result = await PlaceRepository.createPlace(
    { ...rest, city: cityLowerCase, country: countryLowerCase },
    openingHours,
    faq,
  );

  if (!result) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      "Failed to create place",
    );
  }
  return result;
};

// ** Update place information like
const updatePlaceFromDB = async (
  token: string,
  id: string,
  payload: Partial<
    Place & {
      removePlaceType?: PlaceType[];
      removeCategory?: Categories[];
    }
  >,
) => {
  if (!token) {
    throw new AppError(StatusCodes.NOT_FOUND, "token not found");
  }

  if (!Object.keys(payload).length) {
    throw new AppError(StatusCodes.BAD_REQUEST, "Request body is empty");
  }

  // Get the existing place
  const existingPlace = await PlaceRepository.getPlaceFromDbById(id);
  if (!existingPlace) {
    throw new AppError(StatusCodes.NOT_FOUND, "Place not found");
  }

  // // Handle placeType removal
  // if (payload.removePlaceType) {
  //   const currentPlaceTypes = existingPlace.placeType || [];
  //   payload.placeType = currentPlaceTypes.filter(
  //     (type: PlaceType) => !payload.removePlaceType!.includes(type),
  //   );
  //   delete payload.removePlaceType; // Remove the special field before saving
  // }
  // // Normal placeType update (merge new values)
  // else if (payload.placeType) {
  //   const currentPlaceTypes = existingPlace.placeType || [];
  //   payload.placeType = Array.from(
  //     new Set([...currentPlaceTypes, ...(payload.placeType as PlaceType[])]),
  //   );
  // }

  // // Handle category removal
  // if (payload.removeCategory) {
  //   const currentCategories = existingPlace.category || [];
  //   payload.category = currentCategories.filter(
  //     (cat: Categories) => !payload.removeCategory!.includes(cat),
  //   );
  //   delete payload.removeCategory; // Remove the special field before saving
  // }
  // // Normal category update (merge new values)
  // else if (payload.category) {
  //   const currentCategories = existingPlace.category || [];
  //   payload.category = Array.from(
  //     new Set([...currentCategories, ...(payload.category as Categories[])]),
  //   );
  // }

  const result = await PlaceRepository.updatePlace(id, payload);
  return result;
};

// ** Update place information like
const updatePlaceCountFromDb = async (placeId: string) => {
  // ? if token is not provided
  if (!placeId) {
    throw new AppError(StatusCodes.NOT_FOUND, "Place id not found");
  }

  const getPlace = await PlaceRepository.getPlaceFromDbById(placeId);

  if (!getPlace) {
    throw new AppError(StatusCodes.NOT_FOUND, "Place is not found by this id");
  }

  const updatePlace = await PlaceRepository.updatePlaceCount(placeId);

  return updatePlace;
};

// ** Update featured image
const updateFeaturedImageService = async (
  placeId: string,
  file: Express.Multer.File,
) => {
  // Find the place first
  const place = await PlaceRepository.getPlaceFromDbById(placeId);

  if (!place) {
    throw new AppError(StatusCodes.NOT_FOUND, "Place not found");
  }

  // If there's an existing image, delete it from storage
  if (place.featuredImage) {
    await deleteFileByUrl(place.featuredImage);
  }

  // Upload the new image
  const uploadUrl = await constructUrlAndImageUploaderUtil(
    file,
    `places/featured-image`,
  );

  // Update the place document
  const result = await PlaceRepository.updatePlace(placeId, {
    featuredImage: uploadUrl,
  });

  return result;
};

// ** Update featured image
const updateItemImageService = async (
  placeId: string,
  file: Express.Multer.File,
) => {
  const place = await PlaceRepository.getPlaceById(placeId);

  if (!place) {
    throw new AppError(StatusCodes.NOT_FOUND, " noPlacet found");
  }

  // Delete existing image if any
  if (place.itemImages) {
    await deleteFileByUrl(place.itemImages);
  }

  // Upload new image
  const uploadUrl = await constructUrlAndImageUploaderUtil(
    file,
    `places/item-image`,
  );

  // Update the place document
  const result = await PlaceRepository.updatePlace(placeId, {
    itemImages: uploadUrl,
  });

  return result;
};

// ** Update gallery images
const updateGalleryImagesService = async (
  placeId: string,
  files: Express.Multer.File[],
) => {
  const place = await PlaceRepository.getPlaceFromDbById(placeId);

  if (!place) {
    throw new AppError(StatusCodes.NOT_FOUND, "Place not found");
  }

  // Check if adding these would exceed the limit
  //const currentGallerySize = place.galleryImages?.length || 0;
  // if (currentGallerySize + files.length > 5) {
  //   throw new AppError(
  //     StatusCodes.BAD_REQUEST,
  //     `Cannot add ${files.length} images. Maximum gallery size is 5. You can add up to ${5 - currentGallerySize} more images.`,
  //   );
  // }

  // Upload all new images
  const uploadPromises = files.map((file) =>
    constructUrlAndImageUploaderUtil(file, `places/gallery-images`),
  );

  const newImageUrls = await Promise.all(uploadPromises);

  // Update the place document
  const existingGallery = place.galleryImages || [];
  const updatedGallery = [...existingGallery, ...newImageUrls];

  const result = await PlaceRepository.updatePlace(placeId, {
    galleryImages: updatedGallery,
  });

  return result;
};

// ** Update Country images
const updateCountryImage = async (
  userId: string,
  placeId: string,
  file: Express.Multer.File,
) => {
  if (!userId) {
    throw new AppError(
      StatusCodes.UNAUTHORIZED,
      "You are not authorized ~ because you are not logged in!",
    );
  }

  if (!file) {
    throw new AppError(StatusCodes.BAD_REQUEST, "Country image are required");
  }
  const place = await PlaceRepository.getPlaceFromDbById(placeId);

  if (!place) {
    throw new AppError(StatusCodes.NOT_FOUND, "Place not found");
  }
  let uploadUrl = "";

  if (file) {
    // Upload new image
    uploadUrl = await constructUrlAndImageUploaderUtil(
      file,
      `places/country-images`,
    );
  }

  // Update the place document
  const result = await PlaceRepository.updatePlaceCountryImage(
    place.country,
    uploadUrl,
  );

  if (result?.count > 0) {
    if (place.countryImage) {
      await deleteFileByUrl(place.countryImage);
    }
  } else {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      "Failed to update country image",
    );
  }

  return result;
};

// ** Update Country images
const updateCityImage = async (placeId: string, file: Express.Multer.File) => {
  const place = await PlaceRepository.getPlaceFromDbById(placeId);

  if (!place) {
    throw new AppError(StatusCodes.NOT_FOUND, "Place not found");
  }

  let uploadUrl = "";

  if (file) {
    // Upload new image
    uploadUrl = await constructUrlAndImageUploaderUtil(
      file,
      `places/city-images`,
    );
  }

  console.log("uploadUrl", uploadUrl);
  // Update the place document
  const result = await PlaceRepository.updatePlaceCityImage(
    place.city,
    uploadUrl,
  );

  if (result?.count > 0) {
    if (place.cityImage) {
      await deleteFileByUrl(place.cityImage);
    }
  } else {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      "Failed to update city image",
    );
  }

  return result;
};

// ** Delete place from db
const deletePlaceFromDb = async (id: string) => {
  if (!id) {
    throw new AppError(StatusCodes.BAD_REQUEST, "Id must be provided");
  }

  // TODO --> check if id exist on db or not
  const existingPlace = await PlaceRepository.getPlaceById(id);

  if (!existingPlace) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "There is now places on this id",
    );
  }

  // TODO --> Delete all the existing file attached with this collections
  await Promise.all([
    await deleteSingleFile(existingPlace.itemImages),
    await deleteSingleFile(existingPlace.featuredImage),
    await deleteMultipleFile(existingPlace.galleryImages),
  ]);

  // TODO --> delete the place
  const result = await PlaceRepository.deletePlaceById(id);
  return result;
};

export const PlaceServices = {
  getAdminApprovalPlaceFromDb,
  createPlaceIntoDB,
  getAllPlacesFromDb,
  updatePlaceFromDB,
  deletePlaceFromDb,
  getPlaceById,
  getAllCitiesFromDb,
  getAllCountriesFromDB,
  updatePlaceCountFromDb,
  getAllCategoriesFromDB,
  getAllPlacesStatsFromDb,
  getUserAddedPlaces,

  ///////////////////// Media Upload Routes /////////////////////

  updateFeaturedImageService,
  updateItemImageService,
  updateGalleryImagesService,
  updateCountryImage,
  updateCityImage,
};
