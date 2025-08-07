import { z } from "zod";

// TODO --> Review validation schema via zod
const createReviewValidationSchema = z.object({
  body: z.object({
    comment: z.string().min(3).trim(),
    reviewImages: z.array(z.string()).optional(),

    service: z.number().min(1).max(5).default(1),
    valueForMoney: z.number().min(1).max(5).default(1),
    location: z.number().min(1).max(5).default(1),
    cleanliness: z.number().min(1).max(5).default(1),
  }),
});

// TODO --> Review update validation schema
const updateReviewValidationSchema = z.object({
  body: z.object({
    comment: z.string().min(3).trim().optional(),
    reviewImages: z.array(z.string()).optional().optional(),
    service: z.number().min(1).max(5).optional(),
    valueForMoney: z.number().min(1).max(5).optional(),
    location: z.number().min(1).max(5).optional(),
    cleanliness: z.number().min(1).max(5).optional(),
  }),
});

const updateReviewsSpecificImage = z.object({
  body: z.object({
    updatableReviewImages: z.string({
      required_error: "Updatable image url is required",
    }),
  }),
});

const deleteReviewSpecificImage = z.object({
  body: z.object({
    deleteAbleReviewImages: z.string({
      required_error: "deletable image url is required",
    }),
  }),
});

// TODO --> Review Reply validation schema via zod
const createReplyValidationSchema = z.object({
  body: z.object({
    reply: z.string().min(3).trim(),
    reviewId: z.string(),
  }),
});

// TODO --> Review Reply validation schema via zod `update`
const updateReplyValidationSchema = z.object({
  body: z.object({
    reply: z.string().min(3).trim(),
  }),
});

export const ReviewValidationSchemas = {
  create: createReviewValidationSchema,
  update: updateReviewValidationSchema,
  updateReviewImage: updateReviewsSpecificImage,
  createReply: createReplyValidationSchema,
  updateReply: updateReplyValidationSchema,
  deleteReviewSpecificImage,
};
