import { GENDER, UserRole } from "@prisma/client";
import { z } from "zod";

// TODO --> user validation schema via zod
const createUserValidationSchema = z.object({
  body: z.object({
    firstName: z.string().min(1).max(20).trim(),
    lastName: z.string().max(20).trim().optional(),
    email: z.string().email().trim(),
    password: z
      .string({
        invalid_type_error: "password must be string",
      })
      .min(6, { message: "Password shouldn't be less then 6 characters" })
      .max(18, { message: "Password shouldn't be more than 18 characters" }),
    userImage: z.string().trim().optional(),
  }),
});

// TODO --> update user validation schema
const updateUserValidationSchema = z.object({
  body: z.object({
    firstName: z.string().min(1).max(20).trim().optional(),
    lastName: z.string().max(20).trim().optional(),

    email: z.string().email().trim().optional(),
    password: z
      .string({
        invalid_type_error: "password must be string",
      })
      .min(6, { message: "Password shouldn't be less then 6 characters" })
      .max(18, { message: "Password shouldn't be more than 18 characters" })
      .trim()
      .optional(),
    userImage: z.string().trim().optional(),
  }),
});

// TODO --> update user role validation schema
const updateRoleValidationSchema = z.object({
  body: z.object({
    email: z.string().email().trim(),
    role: z.enum([...Object.values(UserRole)] as [string, ...string[]]),
  }),
});

const createProfileValidationSchema = z.object({
  body: z.object({
    mobileNumber: z.string().trim().optional(),
    faxNumber: z.string().trim().optional(),
    skype: z.string().trim().optional(),
    facebookURL: z.string().trim().optional(),
    twitterURL: z.string().trim().optional(),
    instagramURL: z.string().trim().optional(),
    youtubeURL: z.string().trim().optional(),
    pinterestURL: z.string().trim().optional(),
    linkedinURL: z.string().trim().optional(),
    websiteURL: z.string().trim().optional(),
    gender: z
      .enum([...Object.values(GENDER)] as [string, ...string[]])
      .optional(),
  }),
});

export const UserSchemaValidation = {
  createUserValidationSchema,
  updateUserValidationSchema,
  updateRoleValidationSchema,
  createProfileValidationSchema,
  updateUserProfile: createProfileValidationSchema,
};
