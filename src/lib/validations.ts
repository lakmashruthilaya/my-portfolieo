import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(80, "Full name must be under 80 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(120, "Subject must be under 120 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be under 2000 characters."),
  // Honeypot field for spam protection (should always remain empty)
  website: z.string().max(0, "Spam detected.").optional().default(""),
  // Minimum interaction timing check (milliseconds epoch when form mounted)
  formLoadedAt: z.number().optional(),
});

export type ContactFormValues = z.input<typeof contactSchema>;
export type ContactParsedValues = z.output<typeof contactSchema>;
