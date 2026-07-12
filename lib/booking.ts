import { z } from "zod";

export const consultationTypes = [
  "Palm reading",
  "Astrology consultation",
  "Career guidance",
  "Family guidance",
  "General consultation",
] as const;

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().optional(),
  preferredDate: z
    .string()
    .min(1, "Please choose a preferred date.")
    .refine((value) => !Number.isNaN(new Date(`${value}T00:00:00`).getTime()), {
      message: "Please choose a valid date.",
    }),
  preferredTime: z.string().min(1, "Please choose a preferred time."),
  consultationType: z.enum(consultationTypes, {
    message: "Please choose a consultation type.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please share a little context for the consultation.")
    .max(1200, "Please keep the message under 1200 characters."),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;

export function isWeekendDate(value: string) {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return false;
  }

  const day = date.getDay();
  return day === 0 || day === 6;
}
