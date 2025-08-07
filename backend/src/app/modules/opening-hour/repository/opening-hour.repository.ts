import { OpeningHour } from "@prisma/client";
import prisma from "../../../../utils/prisma.utils";

// ** Get opening-hour by the Id
const getSingleOpeningHour = async (id: string) => {
  return prisma.openingHour.findUnique({
    where: {
      id,
    },
  });
};

// ** Get total count of  opening-hour by the placeId
const getAllOpeningHoursByPlaceIdCount = async (placeId: string) => {
  return prisma.openingHour.count({
    where: {
      placeId,
    },
  });
};

const getAllOpeningHoursByPlaceId = async (placeId: string) => {
  return prisma.openingHour.findMany({
    where: {
      placeId,
    },
  });
};

// ** Get all opening-hour
const getAllOpeningHour = async (query?: Record<string, any>) => {
  if (query) {
    return prisma.openingHour.findMany({
      where: {
        ...query,
      },
    });
  } else {
    return prisma.openingHour.findMany({});
  }
};

// ** create opening-hour
const createOpeningHour = async (payload: OpeningHour) => {
  return prisma.openingHour.create({
    data: payload,
  });
};

// ** update opening-hour
const updateOpeningHour = async (id: string, payload: Partial<OpeningHour>) => {
  return prisma.openingHour.update({ where: { id }, data: payload });
};

// ** Get all opening-hour
const deleteOpeningHourById = async (id: string) => {
  return prisma.openingHour.delete({ where: { id } });
};

export const OpeningHourRepository = {
  getSingleOpeningHour,
  getAllOpeningHour,
  deleteOpeningHourById,
  updateOpeningHour,
  createOpeningHour,
  getAllOpeningHoursByPlaceIdCount,
  getAllOpeningHoursByPlaceId,
};
