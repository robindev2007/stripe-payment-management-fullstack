import { AdminApprovalStatus } from "@prisma/client";
import httpStatus from "http-status-codes";
import AppError from "../../../../errors/appError";
import asyncHandler from "../../../../utils/asyncHandler";
import sendResponse from "../../../../utils/sendResponse";
import { PlaceServices } from "../service/place.service";

// ** get single user
const getSinglePlace = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await PlaceServices.getPlaceById(id);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Place retrieved successfully",
    data: result,
  });
});

// ** get my places user
const getMyPlaces = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const query = req.query as typeof req.query & {
    adminApproval: AdminApprovalStatus;
  };
  const result = await PlaceServices.getUserAddedPlaces(userId, query);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "User added places retrieved successfully",
    data: result,
  });
});

// ** Get all the cities
const getAllTheCities = asyncHandler(async (req, res) => {
  const result = await PlaceServices.getAllCitiesFromDb();

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Cities retrieved successfully",
    data: result,
  });
});

// ** Get all the countries
const getAllTheCountries = asyncHandler(async (req, res) => {
  const result = await PlaceServices.getAllCountriesFromDB();

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Countries retrieved successfully",
    data: result,
  });
});

// ** Get all the categories
const getAllTheCategories = asyncHandler(async (req, res) => {
  const result = await PlaceServices.getAllCategoriesFromDB();

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Categories retrieved successfully",
    data: result,
  });
});

// ** User creation
const createANewPlace = asyncHandler(async (req, res) => {
  const files = req.files as Express.Multer.File[];
  const userId = req.user.id;

  const result = await PlaceServices.createPlaceIntoDB(files, userId, req.body);

  sendResponse(res, {
    statuscode: httpStatus.CREATED,
    success: true,
    message: "Place created successfully",
    data: result,
  });
});

// ** update place
const updateExistingPlace = asyncHandler(async (req, res) => {
  const token = req.user.id;
  const id = req.params.id;
  const result = await PlaceServices.updatePlaceFromDB(token, id, req.body);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Place updated successfully",
    data: result,
  });
});

// ** update place
const updatePlaceCount = asyncHandler(async (req, res) => {
  const { placeId } = req.params;
  const result = await PlaceServices.updatePlaceCountFromDb(placeId);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Place updated successfully",
    data: result,
  });
});

// ** Get place stats
const getAllPlacesStats = asyncHandler(async (req, res) => {
  const result = await PlaceServices.getAllPlacesStatsFromDb();

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Place stats retrieved successfully",
    data: result,
  });
});

// ** update featured image
const updateFeaturedImage = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const placeId = req.params.id;
  const file = req.file;

  if (!userId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "You are not authorized ~ because you are not logged in!",
    );
  }

  if (!file) {
    throw new AppError(httpStatus.BAD_REQUEST, "Featured image is required");
  }

  const result = await PlaceServices.updateFeaturedImageService(placeId, file);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Featured image updated successfully",
    data: result,
  });
});

// ** update item image
const updateItemImage = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const placeId = req.params.id;
  const file = req.file;

  if (!userId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "You are not authorized ~ because you are not logged in!",
    );
  }

  if (!file) {
    throw new AppError(httpStatus.BAD_REQUEST, "Item image is required");
  }

  const result = await PlaceServices.updateItemImageService(placeId, file);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Item image updated successfully",
    data: result,
  });
});

// ** update gallery images
const updateGalleryImages = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const placeId = req.params.id;
  const files = req.files as Express.Multer.File[];

  if (!userId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "You are not authorized ~ because you are not logged in!",
    );
  }

  if (!files || files.length === 0) {
    throw new AppError(httpStatus.BAD_REQUEST, "Gallery images are required");
  }

  const result = await PlaceServices.updateGalleryImagesService(placeId, files);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Gallery images added successfully",
    data: result,
  });
});

// ** update country images
const updateCountryImages = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const placeId = req.params.placeId;
  const file = req.file as Express.Multer.File;

  const result = await PlaceServices.updateCountryImage(userId, placeId, file);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Country image added successfully",
    data: result,
  });
});

// ** update city image
const updateCityImages = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const placeId = req.params.placeId;
  const file = req.file as Express.Multer.File;

  if (!userId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "You are not authorized ~ because you are not logged in!",
    );
  }

  if (!file) {
    throw new AppError(httpStatus.BAD_REQUEST, "City image are required");
  }

  const result = await PlaceServices.updateCityImage(placeId, file);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "City image added successfully",
    data: result,
  });
});

// ** delete place
const deletePlace = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await PlaceServices.deletePlaceFromDb(id);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Place is deleted successfully",
    data: null,
  });
});

// ** Get all Places
const getAllPlaces = asyncHandler(async (req, res) => {
  const result = await PlaceServices.getAllPlacesFromDb(req.query);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Places retrieve successfully",
    data: result,
  });
});

// ** Get all admin approval needed Places
const getAdminApprovalPlace = asyncHandler(async (req, res) => {
  const result = await PlaceServices.getAdminApprovalPlaceFromDb(req.query);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Admin Approval places retrieve successfully",
    data: result,
  });
});

export const PlaceControllers = {
  createANewPlace,
  updateExistingPlace,
  getAllPlaces,
  deletePlace,
  getSinglePlace,
  getAdminApprovalPlace,
  getAllTheCities,
  getAllTheCountries,
  updatePlaceCount,
  getAllTheCategories,
  getAllPlacesStats,
  getMyPlaces,

  ////////////////////////////// Media Images Upload //////////////////////////////
  updateFeaturedImage,
  updateGalleryImages,
  updateItemImage,
  updateCountryImages,
  updateCityImages,
};
