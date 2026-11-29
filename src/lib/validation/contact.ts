import { z } from "zod";
import { services } from "@/data/services";

/**
 * Contact form validation — shared by the browser (instant feedback) and the
 * API route (server-side validation, which is the one that really counts).
 */

/** Options for the "Select service" dropdown. `value` is sent to the server. */
export const inquiryOptions = [
  { value: "general", label: "General inquiry" },
  { value: "visit", label: "Schedule a visit" },
  ...services.map((service) => ({ value: service.slug, label: service.title })),
  { value: "activities", label: "Activities & wellbeing" },
  { value: "other", label: "Something else" },
] as const;

const inquiryValues = inquiryOptions.map((option) => option.value) as [string, ...string[]];

export function inquiryLabel(value: string) {
  return inquiryOptions.find((option) => option.value === value)?.label ?? "General inquiry";
}

const phonePattern = /^[+()\d\s.-]{6,25}$/;

export const contactFormSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name").max(60, "That name is too long"),
  lastName: z.string().trim().min(1, "Please enter your last name").max(60, "That name is too long"),
  email: z.string().trim().min(1, "Please enter your email address").max(120).pipe(z.email("Please enter a valid email address")),
  phone: z
    .string()
    .trim()
    .max(25, "That phone number is too long")
    .refine((value) => value === "" || phonePattern.test(value), "Please enter a valid phone number"),
  inquiry: z.enum(inquiryValues, { message: "Please select a service" }),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters)")
    .max(3000, "Please keep your message under 3000 characters"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/**
 * What the API receives: the form values plus two spam-protection fields.
 *  - `website`:   hidden "honeypot" input — real people leave it empty
 *  - `startedAt`: timestamp when the form was rendered — bots submit instantly
 */
export const contactRequestSchema = contactFormSchema.extend({
  website: z.string().max(200).optional().default(""),
  startedAt: z.number().int().positive(),
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;
