import { CommentReply, Review } from "@prisma/client";
import { StatusCodes } from "http-status-codes";
import AppError from "../../../../errors/appError";
import { I_PaginationResponse } from "../../../../interface/common.interface";
import constructUrlAndImageUploaderUtil from "../../../../utils/constructCloudinaryUrlAndUploadImage";
import { deleteMultipleFile } from "../../../../utils/deleteFile";
import { deleteFileByUrl } from "../../../../utils/unlinkExistingFile";
import { UserRepository } from "../../user/repository/user.repository";
import { ReviewRepository } from "../repository/review.repository";

// ** Get all review from db
const getAllReviewsFromDb = async (
  query?: Record<string, any>,
): Promise<I_PaginationResponse<Review[]>> => {
  const page = Number(query?.page) || 1;
  const limit = Number(query?.limit) || 10;
  const skip = Number(page - 1) * limit || 0;

  // Get the total count of orders (not limited by pagination)
  const totalCount = await ReviewRepository.getTotalReviewCountFromDb();

  // Calculate totalPages for pagination
  const totalPages = Math.ceil(totalCount / limit);

  // getting only the verified users
  const result = await ReviewRepository.getAllReviewsFromDbPagination(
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
    result,
  };
  return paginationSchema;
};

// ** Get review by the Id
const getReviewFromDbById = async (id: string) => {
  return await ReviewRepository.getReviewById(id);
};

// ** Get review by the Id
const getReviewByPlaceFromDbById = async (placeId: string) => {
  return await ReviewRepository.getReviewByPlaceId(placeId);
};

// ** Creating a review
const createReviewIntoDB = async (
  files: Express.Multer.File[],
  userId: string,
  payload: Review,
) => {
  if (!userId) {
    throw new AppError(StatusCodes.NOT_FOUND, "User is missing!");
  }

  // ? check if user exist on db
  const userExist = await UserRepository.getUserById(userId);

  if (!userExist) {
    throw new AppError(StatusCodes.NOT_FOUND, "User doesn't exist!");
  }

  // ? Injecting userId
  const payloadReplica = { ...payload, userId };

  // ** Handle both array and object formats from Multer
  const filesArray = Array.isArray(files) ? files : Object.values(files).flat();

  if (filesArray.length > 0) {
    filesArray.map(async (file) => {
      const uploadUrl = await constructUrlAndImageUploaderUtil(
        file as Express.Multer.File,
        `reviewImages`,
      );
      payloadReplica.reviewImages = payloadReplica.reviewImages || [];
      payloadReplica.reviewImages.push(uploadUrl);
    });
  }

  const result = await ReviewRepository.createReview(payloadReplica);

  return result;
};

// ** Update review information like ~ Image upload
const updateReviewFromDB = async (
  id: string,
  files: Express.Multer.File[],
  userId: string,
  payload: Partial<Review>,
) => {
  // ? check if user exist on db
  if (!id) {
    throw new AppError(StatusCodes.NOT_FOUND, "Review id is missing!");
  }

  // ** Handle both array and object formats from Multer
  const filesArray = Array.isArray(files) ? files : Object.values(files).flat();

  // ? if req body includes nothing
  if (!Object.keys(payload).length && filesArray.length < 0) {
    throw new AppError(StatusCodes.BAD_REQUEST, "Request body is empty");
  }

  // check fi the review exist or not
  const isReviewExist = await ReviewRepository.getReviewById(id);

  if (!isReviewExist) {
    throw new AppError(StatusCodes.NOT_FOUND, "No review found with this id!");
  }

  // other user can't edit another review
  if (isReviewExist.userId !== userId) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "You can't edit other's review",
    );
  }

  const payloadReplica = { ...payload };
  payloadReplica.reviewImages = [...isReviewExist.reviewImages];
  if (filesArray.length > 0) {
    filesArray.map(async (file) => {
      const uploadUrl = await constructUrlAndImageUploaderUtil(
        file as Express.Multer.File,
        `reviewImages`,
      );

      if (payloadReplica?.reviewImages?.length) {
        payloadReplica.reviewImages.push(uploadUrl);
      }
    });
  }

  const result = await ReviewRepository.updateReview(id, payloadReplica);
  return result;
};

// ** Update only one review image
const updateReviewImageOnlyFromDB = async (
  reviewId: string,
  file: Express.Multer.File,
  userId: string,
  payload: { updatableReviewImages: string },
) => {
  // ** check if user exist on db
  if (!reviewId) {
    throw new AppError(StatusCodes.NOT_FOUND, "Review id is missing!");
  }

  // ** if req body includes nothing
  if (!Object.keys(payload).length && Object.keys(file).length < 0) {
    throw new AppError(StatusCodes.BAD_REQUEST, "Request body can't be empty");
  }

  // check fi the review exist or not
  const isReviewExist = await ReviewRepository.getReviewById(reviewId);

  if (!isReviewExist) {
    throw new AppError(StatusCodes.NOT_FOUND, "No review found with this id!");
  }

  // other user can't edit another review
  if (isReviewExist.userId !== userId) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "You can't edit other's review",
    );
  }

  const payloadReplica = { ...payload, ...isReviewExist };

  if (file) {
    // ** will first delete the existing image from `folder`
    await deleteFileByUrl(payloadReplica.updatableReviewImages);

    // ** Then construct the new image url
    const uploadUrl = await constructUrlAndImageUploaderUtil(
      file as Express.Multer.File,
      `reviewImages`,
    );

    // ** Then push the new image url to the existing review images
    payloadReplica.reviewImages = [...isReviewExist.reviewImages, uploadUrl];
  }

  const { id, updatableReviewImages, ...rest } = payloadReplica;

  const result = await ReviewRepository.updateReview(id, rest);
  return result;
};

// ** Delete Review from db
const deleteReviewFromDb = async (id: string, userId: string) => {
  if (!id || !userId) {
    throw new AppError(StatusCodes.NOT_FOUND, "Id must be provided");
  }

  // TODO --> check if id exist on db or not
  const isReviewExist = await ReviewRepository.getReviewById(id);

  if (!isReviewExist) {
    throw new AppError(StatusCodes.NOT_FOUND, "No review exist");
  }

  if (isReviewExist.userId !== userId) {
    throw new AppError(
      StatusCodes.BAD_REQUEST,
      "You can't delete others comment",
    );
  }

  // TODO --> Delete related images from local folder
  if (isReviewExist.reviewImages.length > 0) {
    await deleteMultipleFile(isReviewExist.reviewImages);
  }

  // TODO --> delete the review
  return await ReviewRepository.deleteReviewById(id);
};

//**////////////////////////////////////////// Reply //////////////////////////////////////////**//

// ** Creating a reply
const createReplyIntoDB = async (userId: string, payload: CommentReply) => {
  if (!userId) {
    throw new AppError(StatusCodes.NOT_FOUND, "User is missing!");
  }

  // ? check if user exist on db
  const userExist = await UserRepository.getUserById(userId);

  if (!userExist) {
    throw new AppError(StatusCodes.NOT_FOUND, "User doesn't exist!");
  }

  // ? Injecting userId
  const payloadReplica = { ...payload, userId };

  const result = await ReviewRepository.createReply(payloadReplica);

  return result;
};

// ** get all replies
const getRepliesFromDB = async () => {
  const result = await ReviewRepository.getAllReplies();

  return result;
};

// ** get all replies
const getRepliesByReviewIdFromDB = async (commentId: string) => {
  const result = await ReviewRepository.getReviewsReplies(commentId);

  return result;
};

// ** update replies
const updateRepliesFromDB = async (
  id: string,
  userId: string,
  payload: Partial<CommentReply>,
) => {
  if (!id || !userId) {
    throw new AppError(StatusCodes.NOT_FOUND, "No reply id found");
  }

  // check if the reply exist or not
  const existReply = await ReviewRepository.getSingleReply(id);

  if (!existReply) {
    throw new AppError(StatusCodes.NOT_FOUND, "No reply found with this id!");
  }

  // other user can't edit another reply
  if (existReply.userId !== userId) {
    throw new AppError(StatusCodes.NOT_FOUND, "You can't edit other's reply");
  }

  const result = await ReviewRepository.updateReply(id, payload);
  return result;
};

// ** Delete replies
const deleteRepliesFromDB = async (id: string, userId: string) => {
  if (!id || !userId) {
    throw new AppError(StatusCodes.NOT_FOUND, "No reply id found");
  }

  // check if the reply exist or not
  const existReply = await ReviewRepository.getSingleReply(id);

  if (!existReply) {
    throw new AppError(StatusCodes.NOT_FOUND, "No reply found with this id!");
  }

  // other user can't delete another reply
  if (existReply.userId !== userId) {
    throw new AppError(StatusCodes.NOT_FOUND, "You can't delete other's reply");
  }

  const result = await ReviewRepository.deleteReply(id);
  return result;
};

export const ReviewServices = {
  createReviewIntoDB,
  getAllReviewsFromDb,
  updateReviewFromDB,
  getReviewFromDbById,
  getReviewByPlaceFromDbById,
  updateReviewImageOnlyFromDB,
  deleteReviewFromDb,

  ///////////////////////////////////////
  //   Reply
  ///////////////////////////////////////
  createReplyIntoDB,
  getRepliesFromDB,
  updateRepliesFromDB,
  deleteRepliesFromDB,
  getRepliesByReviewIdFromDB,
};
