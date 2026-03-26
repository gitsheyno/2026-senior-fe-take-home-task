import { z } from "zod";
/**
 * bookingFormSchema
 *
 * Defines validation rules for the booking form.
 * Used as a single source of truth for form validation.
 */
export const bookingFormSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  travellers: z.string().min(1, "Please select number of travellers"),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((value) => !value || /^\+?[0-9\s\-()]{7,20}$/.test(value), {
      message: "Please enter a valid phone number",
    }),
  specialRequests: z.string().optional(),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;
