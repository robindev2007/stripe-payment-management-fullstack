import { z } from "zod";

// TODO --> user validation schema via zod
const createFAQValidationSchema = z.object({
  body: z.object({
    question: z
      .string()
      .min(3, { message: "Questions must include in min 3 characters" })
      .trim(),
    answer: z
      .string()
      .min(2, { message: "Answer must include in min 2 characters" })
      .trim(),
    placeId: z.string({
      required_error: "PlaceId is required",
    }),
  }),
});

// TODO --> update user validation schema
const updateFAQValidationSchema = z.object({
  body: z.object({
    questions: z
      .string()
      .min(3, { message: "Questions must include in min 3 characters" })
      .trim()
      .optional(),
    answer: z.string().min(3).trim().optional(),
  }),
});

export const FAQSchemaValidation = {
  create: createFAQValidationSchema,
  update: updateFAQValidationSchema,
};
