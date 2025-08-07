import { DayName } from "@prisma/client";
import { z } from "zod";

// TODO --> user validation schema via zod
const createOpeningHourValidationSchema = z.object({
  body: z.object({
    dayName: z.enum([...Object.values(DayName)] as [string, ...string[]]),
    isClosed: z.boolean().default(false),
    startTime: z
      .string()
      .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/, {
        message:
          "Start time must be in HH:MM:SS format (e.g., 09:00:00 or 14:30:00)",
      }),
    endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/, {
      message:
        "End time must be in HH:MM:SS format (e.g., 09:00:00 or 14:30:00)",
    }),
    placeId: z.string({
      required_error: "PlaceId is required",
    }),
  }),
});

// TODO --> update user validation schema
const updateOpeningHourValidationSchema = z.object({
  body: z.object({
    dayName: z.enum([...Object.values(DayName)] as [string, ...string[]]),
    isClosed: z.boolean().default(false),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
    placeId: z.string({
      required_error: "PlaceId is required",
    }),
  }),
});

export const OpeningHourSchemaValidation = {
  create: createOpeningHourValidationSchema,
  update: updateOpeningHourValidationSchema,
};
