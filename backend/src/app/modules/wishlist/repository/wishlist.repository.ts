import { WishList } from "@prisma/client";
import prisma from "../../../../utils/prisma.utils";

// ** Get WishList by the Id
const getSingleWishList = async (id: string) => {
  return prisma.wishList.findUnique({
    where: {
      id,
    },
  });
};

// ** Get all WishList
const getAllWishList = async (userId: string) => {
  return prisma.wishList.findMany({
    where: {
      userId,
    },
    include: {
      place: true,
      user: true,
    },
  });
};

// ** create WishList
const createWishList = async (payload: WishList) => {
  return prisma.wishList.create({
    data: payload,
  });
};

// ** update WishList
const updateWishList = async (id: string, payload: Partial<WishList>) => {
  return prisma.wishList.update({ where: { id }, data: payload });
};

// ** Get all WishList
const deleteWishListById = async (id: string) => {
  return prisma.wishList.delete({ where: { id } });
};

export const WishListControllersRepository = {
  createWishList,
  getSingleWishList,
  getAllWishList,
  deleteWishListById,
  updateWishList,
};
