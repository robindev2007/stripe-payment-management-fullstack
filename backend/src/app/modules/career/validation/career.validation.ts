import z from "zod";

const validateCreateCareer = z.object({
  body: z.object({
    heading: z.string().min(3, "Minimum 3 characters required for heading"),
    description: z
      .string()
      .min(3, "Minimum 3 characters required for description"),
    subHeading: z
      .string()
      .min(3, "Minimum 3 characters required for sub-heading"),
    applyLink: z.string().url("Invalid URL format for apply link"),
  }),
});

const validateUpdateCareer = z.object({
  body: z.object({
    heading: z
      .string()
      .min(3, "Minimum 3 characters required for heading")
      .optional(),
    description: z
      .string()
      .min(3, "Minimum 3 characters required for description")
      .optional(),
    subHeading: z
      .string()
      .min(3, "Minimum 3 characters required for sub-heading")
      .optional(),
    applyLink: z.string().url("Invalid URL format for apply link").optional(),
  }),
});

export const ValidateCareerViaZOD = {
  validateCreateCareer,
  validateUpdateCareer,
};
