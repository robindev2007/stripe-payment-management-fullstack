import { OpeningHour } from "@prisma/client";
import { StatusCodes } from "http-status-codes";
import AppError from "../../../../errors/appError";
import { OpeningHourRepository } from "../repository/opening-hour.repository";
import { timeValidator } from "../utils/opening-hour.utils";

// ** Get all opening-hour from db
const getAllOpeningHourFromDb = async (query?: Record<string, any>) => {
  return await OpeningHourRepository.getAllOpeningHour(query);
};

// ** Get opening-hour by the Id
const getOpeningHourFromDbById = async (id: string) => {
  return await OpeningHourRepository.getSingleOpeningHour(id);
};

// ** Creating a opening-hour

/** STARTING BUSINESS-LOGIC 🪵
 * Step 1:
 * first it will check existing week days
 * if there is already a day created then there is no way to create another one opening hour for that that.
 *  i.e -> Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday
 *  --> if Saturday exist then there is no way to create another Saturday opening hour
 * /////////////////////////////////////////////////////////////////////////////////////////
 * * Step 2:
 * * Validate start time & end time
 * * If start time is greater than end time then throw an error
 * * * i.e -> start time: 10:00 AM, end time: 9:00 AM
 * * * * Step 3:
 * * * * A place can't have more than days of week Sat-Fri
 */
const createOpeningHourIntoDB = async (payload: OpeningHour) => {
  // Step 1: Check existing weekdays for the same placeId
  const existingDays = await OpeningHourRepository.getAllOpeningHoursByPlaceId(
    payload.placeId,
  );

  const dayNames = existingDays.map((hour) => hour.dayName);

  if (dayNames.includes(payload.dayName)) {
    throw new Error(
      `An opening hour for ${payload.dayName} already exists for this place.`,
    );
  }

  // Step 2: Validate startTime and endTime
  const isStartEndtimeValid = timeValidator(payload.startTime, payload.endTime);

  if (!isStartEndtimeValid) {
    throw new Error(
      `Start time (${payload.startTime}) must be less than end time (${payload.endTime}).`,
    );
  }

  // Create the opening hour if all validations pass
  const result = await OpeningHourRepository.createOpeningHour(payload);
  return result;
};

// ** Update opening-hour information
const updateOpeningHourFromDB = async (
  id: string,
  payload: Partial<OpeningHour>,
) => {
  if (!id) {
    throw new AppError(StatusCodes.NOT_FOUND, "Id must be provided");
  }

  // ** Check if the opening-hour exist
  const faq = await OpeningHourRepository.getSingleOpeningHour(id);
  if (!faq) {
    throw new AppError(StatusCodes.NOT_FOUND, "Opening hour not found");
  }
  // ** Update the opening-hour
  const updatedFAQ = await OpeningHourRepository.updateOpeningHour(id, payload);

  return updatedFAQ;
};

// ** Delete opening-hour from db
const deleteOpeningHourFromDb = async (id: string) => {
  if (!id) {
    throw new AppError(StatusCodes.NOT_FOUND, "Id must be provided");
  }

  // ** Check if the opening-hour exist
  const faq = await OpeningHourRepository.getSingleOpeningHour(id);

  if (!faq) {
    throw new AppError(StatusCodes.NOT_FOUND, "Opening hour not found");
  }
  // ** Delete the opening-hour
  return await OpeningHourRepository.deleteOpeningHourById(id);
};

export const OpeningHourServices = {
  createOpeningHourIntoDB,
  getAllOpeningHourFromDb,
  updateOpeningHourFromDB,
  deleteOpeningHourFromDb,
  getOpeningHourFromDbById,
};
