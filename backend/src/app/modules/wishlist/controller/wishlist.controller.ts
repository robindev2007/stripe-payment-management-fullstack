import httpStatus from "http-status-codes";
import asyncHandler from "../../../../utils/asyncHandler";
import sendResponse from "../../../../utils/sendResponse";
import { WishListServices } from "../service/wishlist.service";

// ** get single Wish-list Wish-list
const getSingleWishList = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await WishListServices.getWishListFromDbById(id);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Wish-list is retrieved successfully",
    data: result,
  });
});

// ** Wish-list creation
const createWishList = asyncHandler(async (req, res) => {
  const result = await WishListServices.createWishListIntoDB(req.body);

  sendResponse(res, {
    statuscode: httpStatus.CREATED,
    success: true,
    message: "Wish-list created successfully.",
    data: result,
  });
});

// TODO --> update Wish-list
const updateWishList = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const result = await WishListServices.updateWishListFromDB(id, req.body);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Wish-list is update successfully",
    data: result,
  });
});

// TODO --> delete Wish-list
const deleteWishList = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await WishListServices.deleteWishListFromDb(id);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Wish-list is deleted successfully",
    data: null,
  });
});

// TODO --> get all Wish-list
const getAllWishList = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const result = await WishListServices.getAllWishListFromDb(userId);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Wish-list retrieved successfully",
    data: result,
  });
});

export const WishListControllers = {
  createWishList,
  updateWishList,
  getAllWishList,
  deleteWishList,
  getSingleWishList,
};
