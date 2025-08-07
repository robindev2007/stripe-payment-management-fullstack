import { FAQ } from "@prisma/client";
import { StatusCodes } from "http-status-codes";
import AppError from "../../../../errors/appError";

import { FAQRepository } from "../repository/faq.repository";

// ** Get all faq from db
const getAllFAQFromDb = async () => {
  return await FAQRepository.getAllFAQ();
};

// ** Get faq by the Id
const getFAQFromDbById = async (id: string) => {
  return await FAQRepository.getSingleFAQ(id);
};

// ** Creating a faq
const createFAQIntoDB = async (payload: FAQ) => {
  const result = await FAQRepository.createFAQ(payload);
  return result;
};

// ** Update faq information
const updateFAQFromDB = async (id: string, payload: Partial<FAQ>) => {
  if (!id) {
    throw new AppError(StatusCodes.NOT_FOUND, "Id must be provided");
  }

  // ** Check if the faq exist
  const faq = await FAQRepository.getSingleFAQ(id);
  if (!faq) {
    throw new AppError(StatusCodes.NOT_FOUND, "FAQ not found");
  }
  // ** Update the faq
  const updatedFAQ = await FAQRepository.updateFAQ(id, payload);

  return updatedFAQ;
};

// ** Delete faq from db
const deleteFAQFromDb = async (id: string) => {
  if (!id) {
    throw new AppError(StatusCodes.NOT_FOUND, "Id must be provided");
  }

  // ** Check if the faq exist
  const faq = await FAQRepository.getSingleFAQ(id);

  if (!faq) {
    throw new AppError(StatusCodes.NOT_FOUND, "FAQ not found");
  }
  // ** Delete the faq
  return await FAQRepository.deleteFAQById(id);
};

export const FAQServices = {
  createFAQIntoDB,
  getAllFAQFromDb,
  updateFAQFromDB,
  deleteFAQFromDb,
  getFAQFromDbById,
};
