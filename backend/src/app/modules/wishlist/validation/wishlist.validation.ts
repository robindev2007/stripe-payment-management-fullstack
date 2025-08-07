import { z } from "zod";

// TODO --> user validation schema via zod
const createWishListValidationSchema = z.object({
  body: z.object({
    userId: z.string().length(24, {
      message: "A id must be exactly 24 characters",
    }),
    placeId: z.string().length(24, {
      message: "A id must be exactly 24 characters",
    }),
  }),
});

// TODO --> update user validation schema
const updateWishListValidationSchema = z.object({
  body: z.object({
    userId: z
      .string()
      .length(24, {
        message: "A id must be exactly 24 characters",
      })
      .optional(),
    placeId: z
      .string()
      .length(24, {
        message: "A id must be exactly 24 characters",
      })
      .optional(),
  }),
});

export const WishListSchemaValidation = {
  create: createWishListValidationSchema,
  update: updateWishListValidationSchema,
};
