import { AdminApprovalStatus, Categories, PlaceType } from "@prisma/client";
import { z } from "zod";

const createPlaceValidationSchema = z.object({
  body: z.object({
    placeName: z.string().min(3).max(100).trim(),
    placeDesc: z.string().min(3).trim(),

    category: z.array(
      z.enum([...Object.values(Categories)] as [string, ...string[]]),
    ),
    placeType: z.array(
      z.enum([...Object.values(PlaceType)] as [string, ...string[]]),
    ),

    highlights: z.array(z.string()).optional(),

    menuName: z.string(),
    menuPrice: z.number().nonnegative(),
    menuType: z.string().min(1).trim(),
    menuDesc: z.string().optional().nullable(),
    menuItemImages: z.array(z.string()).optional(),

    city: z.string().min(1).trim(),
    timeZone: z.string().min(1).trim(),
    placeAddress: z.string().min(1).trim(),

    price: z.string(),
    durationType: z.string().min(1).trim(),
    type: z.string().min(1).trim(),

    email: z.string().email().trim(),
    phoneNumber1: z.string().optional(),
    phoneNumber2: z.string().optional(),
    websiteUrl: z.string().optional(),

    facebook: z.string().optional(),
    instagram: z.string().optional(),
    twitter: z.string().optional(),

    thumbnail: z.string().optional(),
    imgUrl: z.array(z.string()).optional(),

    adminApproval: z
      .enum([...Object.values(AdminApprovalStatus)] as [string, ...string[]])
      .default(AdminApprovalStatus.WAITING_FOR_APPROVAL),

    videoLink: z.string().optional(),

    markThisAsFeatured: z.boolean(),
  }),
});

// updated validation schema for updating a place
const updatePlaceValidationSchema = z.object({
  body: z.object({
    placeName: z.string().min(3).max(100).trim().optional(),
    placeDesc: z.string().min(3).trim().optional(),
    category: z
      .array(z.enum([...Object.values(Categories)] as [string, ...string[]]))
      .optional(),
    placeType: z
      .array(z.enum([...Object.values(PlaceType)] as [string, ...string[]]))
      .optional(),

    // Special fields for removing place type and category
    removePlaceType: z
      .array(z.enum([...Object.values(PlaceType)] as [string, ...string[]]))
      .optional(),

    // Special fields for removing category
    removeCategory: z
      .array(z.enum([...Object.values(Categories)] as [string, ...string[]]))
      .optional(),

    views: z
      .number()
      .nonnegative({ message: "Views count can't be negative" })
      .optional(),
    highlights: z.array(z.string()).optional(),
    menuName: z.string().optional(),
    menuPrice: z.number().nonnegative().optional(),
    menuType: z.string().optional(),
    menuDesc: z.string().optional().nullable(),
    city: z.string().optional(),
    timeZone: z.string().optional(),
    placeAddress: z.string().optional(),
    price: z.string().optional(),
    durationType: z.string().optional(),
    type: z.string().optional(),
    email: z.string().email().trim().optional(),
    phoneNumber1: z.string().optional(),
    phoneNumber2: z.string().optional(),
    websiteUrl: z.string().optional(),
    facebook: z.string().optional(),
    instagram: z.string().optional(),
    twitter: z.string().optional(),
    videoLink: z.string().optional().nullable(),
    markThisAsFeatured: z.boolean().optional(),
    adminApproval: z
      .enum([...Object.values(AdminApprovalStatus)] as [string, ...string[]])
      .optional(),
  }),
});
export const PlaceSchemaValidation = {
  createPlaceValidationSchema,
  update: updatePlaceValidationSchema,
};
