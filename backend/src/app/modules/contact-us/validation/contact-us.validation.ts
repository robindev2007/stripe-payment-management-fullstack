import { z } from "zod";

// TODO --> create validation schema for contact via zod
const createContactUsValidationSchema = z.object({
  body: z.object({
    firstName: z
      .string()
      .min(1, { message: "First Name must be at least 1 characters long" })
      .trim(),
    lastName: z.string().trim(),

    email: z
      .string()
      .email({ message: "Please provide a valid email address" }),

    phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, {
      message: "Please provide a valid phone number",
    }),

    subject: z.string().min(3, {
      message: "Subject must be at least 3 characters long",
    }),

    message: z
      .string()
      .min(3, { message: "Message must be at least 5 characters long" })
      .trim(),
  }),
});

// TODO --> update validation schema for contact via zod
const updateContactUsValidationSchema = z.object({
  body: z.object({
    firstName: z
      .string()
      .min(1, { message: "First Name must be at least 1 characters long" })
      .trim()
      .optional(),
    lastName: z.string().trim().optional(),
    email: z
      .string()
      .email({ message: "Please provide a valid email address" })
      .optional(),
    phone: z
      .string()
      .regex(/^\+?[1-9]\d{1,14}$/, {
        message: "Please provide a valid phone number",
      })
      .optional(),
    message: z
      .string()
      .min(3, { message: "Message must be at least 3 characters long" })
      .trim()
      .optional(),
  }),
});
export const ContactUsSchemaValidation = {
  create: createContactUsValidationSchema,
  update: updateContactUsValidationSchema,
};
