import { AdminApprovalStatus, Place, Prisma } from "@prisma/client";
import prisma from "../../../../utils/prisma.utils";
import {
  getPropsByCityOrCountry,
  thumbnailOfCountry,
} from "../utils/place.utils";

// ** Get the place by its objectId
const getPlaceById = async (id: string) => {
  return await prisma.place.findUnique({
    where: {
      id,
    },
  });
};

// ** Get the place by its listed cities
const getPlacesByCities = async () => {
  // 1. First get cities with counts
  const cities = await prisma.place.groupBy({
    by: ["city"],
    where: { adminApproval: AdminApprovalStatus.APPROVED },
    _count: true,
    orderBy: { city: "asc" },
  });

  // 2. Then get all places for these cities
  const placesByCity = await prisma.place.findMany({
    where: {
      city: { in: cities.map((c) => c.city) },
      adminApproval: AdminApprovalStatus.APPROVED,
    },
    orderBy: { city: "asc" },
  });

  // 3. Group in JavaScript
  const groupedCities = cities.map((c) => ({
    id: getPropsByCityOrCountry(placesByCity, c.city, "id")[0] || "", // Use the first id as representative
    city: c.city,
    count: c._count,
    cityThumbnail:
      getPropsByCityOrCountry(placesByCity, c.city, "cityImage")[0] || "", // Use the first thumbnail as representative
  }));

  return groupedCities;
};

// ** Get the place by its countries
const getAllPlacesByCountries = async () => {
  // 1. First get countries with counts
  const countries = await prisma.place.groupBy({
    by: ["country"],
    where: { adminApproval: AdminApprovalStatus.APPROVED },
    _count: {
      city: true,
    },
    orderBy: { country: "asc" },
  });

  // 2. Then get all places for these countries
  const placesByCountries = await prisma.place.findMany({
    where: {
      country: { in: countries.map((c) => c.country) },
      adminApproval: AdminApprovalStatus.APPROVED,
    },
    orderBy: { country: "asc" },
  });

  // 3. Group in JavaScript
  const groupedCities = countries.map((country) => ({
    id: thumbnailOfCountry(placesByCountries, country, "id")[0] || "", // Use the first id as representative
    city: country.country,
    count: country._count.city,
    countryThumbnail:
      thumbnailOfCountry(placesByCountries, country, "countryImage")[0] || "",
  }));

  return groupedCities;
};

// ** Get all the places categories
const getAllCategories = async () => {
  return await prisma.place.groupBy({
    by: ["category"],
    where: {
      adminApproval: AdminApprovalStatus.APPROVED,
    },
    orderBy: {
      category: "asc",
    },
  });
};

// ** Get all the places stats
const getAllPlaceStats = async () => {
  const totalReviewCount = await prisma.review.count();
  const placeAggregation = await prisma.place.aggregate({
    where: {
      adminApproval: AdminApprovalStatus.APPROVED,
    },
    _count: {
      id: true,
    },
    _sum: {
      views: true,
    },
  });

  return {
    totalReviews: totalReviewCount,
    totalViews: placeAggregation._sum.views,
    totalActivePlaces: placeAggregation._count.id,
  };
};

// ** Get the place by its objectId
const adminApprovalCollection = async (
  adminApprovalType: AdminApprovalStatus,
  limit: number,
  skip: number,
) => {
  return await prisma.place.findMany({
    take: limit,
    skip,
    where: {
      adminApproval: adminApprovalType,
    },

    include: {
      openingHours: true,
      faqs: true,
    },
  });
};

// ** Get place by id
const getPlaceFromDbById = async (id: string) => {
  return prisma.place.findUnique({
    where: {
      id,
    },
    include: {
      faqs: true,
      openingHours: true,
    },
  });
};

// ** get total place count
const getPlaceCount = async () => {
  return prisma.place.count();
};

// ** get total place count
const getPaginatedPlace = async (limit: number, skip: number) => {
  return prisma.place.findMany({
    take: limit,
    skip,
    where: {
      adminApproval: AdminApprovalStatus.APPROVED,
    },
  });
};

// ** Create a place
const createPlace = async (
  payloadReplica: Place,
  openingHoursData: Prisma.OpeningHourCreateWithoutPlaceInput[],
  faq: Prisma.FAQCreateWithoutPlaceInput[],
) => {
  return await prisma.place.create({
    data: {
      ...payloadReplica,
      searchText: [
        payloadReplica.placeName,
        payloadReplica.city,
        payloadReplica.country,
        payloadReplica.placeDesc,
        payloadReplica.price,
        ...payloadReplica.category,
        ...payloadReplica.placeType,
        ...payloadReplica.highlights,
      ]
        .filter(Boolean) // Remove any undefined/null values
        .join(" ")
        .toLowerCase(),
      country: payloadReplica.country.toLowerCase(),
      city: payloadReplica.city.toLowerCase(),
      openingHours: {
        create: openingHoursData,
      },
      faqs: {
        create: faq,
      },
    },
  });
};

// ** Update the place info
function safeArray<T>(arr: T[] | undefined): T[] {
  return arr || [];
}

const updatePlace = async (id: string, payloadReplica: Partial<Place>) => {
  return await prisma.place.update({
    where: {
      id,
    },
    data: {
      ...payloadReplica,
      searchText: [
        payloadReplica.placeName,
        payloadReplica.city,
        payloadReplica.country,
        payloadReplica.placeDesc,
        payloadReplica.price,
        ...safeArray(payloadReplica.category),
        ...safeArray(payloadReplica.placeType),
        ...safeArray(payloadReplica.highlights),
      ]
        .filter((item): item is string => item !== undefined && item !== null)
        .map(String)
        .join(" ")
        .toLowerCase(),
    },
  });
};

// ** Update the place country image
const updatePlaceCountryImage = async (
  country: string,
  countryImageUrl: string,
) => {
  return await prisma.place.updateMany({
    where: {
      country: country.toLowerCase(),
    },
    data: {
      countryImage: countryImageUrl,
    },
  });
};

// ** Update the place country image
const updatePlaceCityImage = async (city: string, cityImageUrl: string) => {
  return await prisma.place.updateMany({
    where: {
      city: city.toLowerCase(),
    },
    data: {
      cityImage: cityImageUrl,
    },
  });
};

// ** Update the place view count only
const updatePlaceCount = async (placeId: string) => {
  return await prisma.place.update({
    where: {
      id: placeId,
    },
    data: {
      views: { increment: 1 },
    },
    select: {
      views: true,
      placeName: true,
      country: true,
      city: true,
    },
  });
};

// ** Delete the place by placeId
const deletePlaceById = async (id: string) => {
  return await prisma.place.delete({
    where: {
      id,
    },
  });
};

export const PlaceRepository = {
  createPlace,
  updatePlace,
  getPlaceById,
  deletePlaceById,
  getPlaceFromDbById,
  getPlaceCount,
  getPaginatedPlace,
  adminApprovalCollection,
  getPlacesByCities,
  getAllPlacesByCountries,
  updatePlaceCount,
  getAllCategories,
  getAllPlaceStats,

  /*  //////////////////////////////////////
  // _> update country and city images
 // ////////////////////////////////////// */
  updatePlaceCountryImage,
  updatePlaceCityImage,
};
