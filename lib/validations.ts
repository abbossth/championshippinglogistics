import { z } from "zod";

export const quoteFormSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[\d\s\-\+\(\)]+$/, "Please enter a valid phone number"),
  pickupZip: z
    .string()
    .length(5, "ZIP code must be 5 digits")
    .regex(/^\d{5}$/, "Please enter a valid ZIP code"),
  deliveryZip: z
    .string()
    .length(5, "ZIP code must be 5 digits")
    .regex(/^\d{5}$/, "Please enter a valid ZIP code"),
  vehicleYear: z
    .string()
    .regex(/^\d{4}$/, "Please enter a valid year")
    .refine(
      (v) => parseInt(v) >= 1900 && parseInt(v) <= new Date().getFullYear() + 1,
      "Please enter a valid vehicle year"
    ),
  vehicleMake: z.string().min(2, "Please enter the vehicle make"),
  vehicleModel: z.string().min(1, "Please enter the vehicle model"),
  runningCondition: z.enum(["running", "non-running", "partial"], {
    error: "Please select the running condition",
  }),
  transportType: z.enum(["open", "enclosed", "expedited"], {
    error: "Please select a transport type",
  }),
  message: z.string().max(1000, "Message must be under 1000 characters").optional(),
  smsConsent: z.boolean().refine((v) => v === true, {
    message: "You must agree to receive communications to proceed",
  }),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(/^[\d\s\-\+\(\)]*$/, "Please enter a valid phone number")
    .optional()
    .or(z.literal("")),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be under 2000 characters"),
  honeypot: z.string().max(0, "Bot detected").optional(),
});

export type QuoteFormSchema = z.infer<typeof quoteFormSchema>;
export type ContactFormSchema = z.infer<typeof contactFormSchema>;
