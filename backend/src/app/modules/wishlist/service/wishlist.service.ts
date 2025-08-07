import { WishList } from "@prisma/client";
import { StatusCodes } from "http-status-codes";
import AppError from "../../../../errors/appError";
import { WishListControllersRepository } from "../repository/wishlist.repository";

// ** Get all faq from db
const getAllWishListFromDb = async (userId: string) => {
  return await WishListControllersRepository.getAllWishList(userId);
};

// ** Get faq by the Id
const getWishListFromDbById = async (id: string) => {
  return await WishListControllersRepository.getSingleWishList(id);
};

// ** Creating a faq
const createWishListIntoDB = async (payload: WishList) => {
  const result = await WishListControllersRepository.createWishList(payload);
  return result;
};

// ** Update faq information
const updateWishListFromDB = async (id: string, payload: Partial<WishList>) => {
  if (!id) {
    throw new AppError(StatusCodes.NOT_FOUND, "Id must be provided");
  }

  // ** Check if the faq exist
  const faq = await WishListControllersRepository.getSingleWishList(id);
  if (!faq) {
    throw new AppError(StatusCodes.NOT_FOUND, "FAQ not found");
  }
  // ** Update the faq
  const updatedFAQ = await WishListControllersRepository.updateWishList(
    id,
    payload,
  );

  return updatedFAQ;
};

// ** Delete faq from db
const deleteWishListFromDb = async (id: string) => {
  if (!id) {
    throw new AppError(StatusCodes.NOT_FOUND, "Id must be provided");
  }

  // ** Check if the faq exist
  const faq = await WishListControllersRepository.getSingleWishList(id);

  if (!faq) {
    throw new AppError(StatusCodes.NOT_FOUND, "FAQ not found");
  }
  // ** Delete the faq
  return await WishListControllersRepository.deleteWishListById(id);
};

export const WishListServices = {
  createWishListIntoDB,
  getAllWishListFromDb,
  updateWishListFromDB,
  deleteWishListFromDb,
  getWishListFromDbById,
};
