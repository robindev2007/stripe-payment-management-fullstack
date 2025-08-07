import { CommentReply, Review } from "@prisma/client";
import prisma from "../../../../utils/prisma.utils";

// ** Get the review by Id
const getReviewById = async (id: string) => {
  return await prisma.review.findUnique({
    where: {
      id,
    },
    include: {
      user: {
        select: {
          firstName: true,
          lastName: true,
          userImage: true,
          email: true,
        },
      },
    },
  });
};

// ** Get the review total count
const getTotalReviewCountFromDb = async () => {
  return await prisma.review.count();
};

// ** Get all reviews
const getAllReviewsFromDbPagination = async (limit: number, skip: number) => {
  return await prisma.review.findMany({
    take: limit,
    skip,
    include: {
      _count: {
        select: {
          CommentReply: true,
        },
      },
    },
    orderBy: {
      updatedAt: "desc",
    },
  });
};

// ** Create a review
const createReview = async (payloadReplica: Review) => {
  return await prisma.review.create({
    data: payloadReplica,
  });
};

// ** get the review by placeID
const getReviewByPlaceId = async (placeId: string) => {
  return await prisma.review.findMany({
    where: {
      placeId,
    },

    orderBy: {
      updatedAt: "desc",
    },
    include: {
      user: {
        select: {
          firstName: true,
          lastName: true,
          userImage: true,
          email: true,
        },
      },
    },
  });
};

// ** Update the review info
const updateReview = async (id: string, payloadReplica: Partial<Review>) => {
  return await prisma.review.update({
    where: {
      id,
    },
    data: payloadReplica,
  });
};

// ** Delete the review by reviewId
const deleteReviewById = async (id: string) => {
  return await prisma.review.delete({
    where: {
      id,
    },
  });
};

//**////////////////////////////////////////// Reply //////////////////////////////////////////**//

// ** Create a review
const createReply = async (payloadReplica: CommentReply) => {
  return await prisma.commentReply.create({
    data: payloadReplica,
  });
};

// ** Get single reply
const getSingleReply = async (id: string) => {
  return await prisma.commentReply.findUnique({
    where: {
      id: id,
    },
  });
};

// ** Get review's reply
const getReviewsReplies = async (commentId: string) => {
  return await prisma.commentReply.findMany({
    where: {
      reviewId: commentId,
    },
  });
};

// ** Get replies
const getAllReplies = async () => {
  return await prisma.commentReply.findMany({});
};

// ** update reply
const updateReply = async (id: string, payload: Partial<CommentReply>) => {
  return await prisma.commentReply.update({
    where: {
      id,
    },
    data: payload,
  });
};

// ** delete reply
const deleteReply = async (id: string) => {
  return await prisma.commentReply.delete({
    where: {
      id,
    },
  });
};

export const ReviewRepository = {
  createReview,
  updateReview,
  getReviewById,
  deleteReviewById,
  getTotalReviewCountFromDb,
  getAllReviewsFromDbPagination,
  getReviewByPlaceId,
  ///////////////////////////////////////
  //   Reply
  ///////////////////////////////////////
  createReply,
  getAllReplies,
  updateReply,
  getSingleReply,
  deleteReply,
  getReviewsReplies,
};
