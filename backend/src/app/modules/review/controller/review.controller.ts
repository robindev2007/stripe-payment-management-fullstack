import httpStatus from "http-status-codes";
import asyncHandler from "../../../../utils/asyncHandler";
import sendResponse from "../../../../utils/sendResponse";
import { ReviewServices } from "../service/review.service";

// ** get all review
const getAllReviews = asyncHandler(async (req, res) => {
  const result = await ReviewServices.getAllReviewsFromDb(req.query);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Review retrieve successfully", // returns a success message if the login is successful.
    data: result, // returns the validated user data or an error message if the login fails.
  });
});

// ** get single review
const getSingleReview = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await ReviewServices.getReviewFromDbById(id);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Review is retrieved successfully",
    data: result,
  });
});

// ** get single review by place id
const getReviewByPlaceId = asyncHandler(async (req, res) => {
  const { placeId } = req.params;
  const result = await ReviewServices.getReviewByPlaceFromDbById(placeId);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Review is retrieved by placeId successfully",
    data: result,
  });
});

// ** Create A Review
const createReview = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const files = req.files as Express.Multer.File[];

  const result = await ReviewServices.createReviewIntoDB(
    files,
    userId,
    req.body,
  );

  sendResponse(res, {
    statuscode: httpStatus.CREATED,
    success: true,
    message: "Review created successfully",
    data: result,
  });
});

// ** update review
const updateReview = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const id = req.params.id;
  const files = req.files as Express.Multer.File[];

  const result = await ReviewServices.updateReviewFromDB(
    id,
    files,
    userId,
    req.body,
  );

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Review is update successfully",
    data: result,
  });
});

// ** update only one review image
const updateOnlyReviewImage = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const id = req.params.id;
  const file = req.file as Express.Multer.File;

  const result = await ReviewServices.updateReviewImageOnlyFromDB(
    id,
    file,
    userId,
    req.body,
  );

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Review image updated successfully",
    data: result,
  });
});

// ** delete review
const deleteReview = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  await ReviewServices.deleteReviewFromDb(id, userId);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Review is deleted successfully",
    data: null,
  });
});

//////////////////////////////////////////// Reply ////////////////////////////////////////////

// 🪶 create reply
const createReply = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const result = await ReviewServices.createReplyIntoDB(userId, req.body);
  sendResponse(res, {
    statuscode: httpStatus.CREATED,
    success: true,
    message: "Reply created successfully",
    data: result,
  });
});

// 🪶 Get all replies
const getReplies = asyncHandler(async (req, res) => {
  const result = await ReviewServices.getRepliesFromDB();

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Reply retrieved successfully",
    data: result,
  });
});

// 🪶 Get replies by review id
const getRepliesByReviewID = asyncHandler(async (req, res) => {
  const { commentId } = req.params;
  const result = await ReviewServices.getRepliesByReviewIdFromDB(commentId);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Review's reply retrieved successfully",
    data: result,
  });
});

// 🪶 Update reply
const updateReply = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const userId = req.user.id;

  const body = req.body;
  const result = await ReviewServices.updateRepliesFromDB(id, userId, body);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Reply updated successfully",
    data: result,
  });
});

// 🪶 delete reply
const deleteReply = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const userId = req.user.id;

  const result = await ReviewServices.deleteRepliesFromDB(id, userId);

  sendResponse(res, {
    statuscode: httpStatus.OK,
    success: true,
    message: "Reply deleted successfully",
    data: result,
  });
});

export const ReviewControllers = {
  createReview,
  getAllReviews,
  deleteReview,
  getSingleReview,
  updateReview,
  updateOnlyReviewImage,
  getReviewByPlaceId,

  ///////////////////////////////////////
  //   Reply
  ///////////////////////////////////////
  createReply,
  getReplies,
  updateReply,
  deleteReply,
  getRepliesByReviewID,
};
