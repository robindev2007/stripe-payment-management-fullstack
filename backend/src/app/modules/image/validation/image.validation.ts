import { z } from "zod";

// TODO --> user validation schema via zod
const deleteSingleImageValidationSchema = z.object({
  body: z.object({
    imageUrl: z.string().url({
      message: "Must be a review image url",
    }),
  }),
});

export const ImageSchemaValidation = {
  deleteImage: deleteSingleImageValidationSchema,
};
