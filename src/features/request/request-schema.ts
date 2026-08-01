import { z } from "zod";

export const serviceIds = [
  "roofing",
  "gutter-cleaning",
  "attic-insulation",
  "air-duct-dryer-vent-cleaning",
  "chimney-repair",
  "attic-fan-work",
] as const;

export const callbackPeriods = [
  "morning_8_12",
  "afternoon_12_4",
  "evening_4_8",
  "no_preference",
] as const;

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Enter a phone number.")
  .max(20, "Enter a phone number with 20 characters or fewer.")
  .regex(/^[\d\s()+.\-]+$/, "Use only numbers and standard phone punctuation.")
  .refine((value) => {
    const digitCount = value.replace(/\D/g, "").length;
    return digitCount >= 7 && digitCount <= 15;
  }, "Enter a phone number with 7 to 15 digits.");

const emailSchema = z
  .string()
  .trim()
  .max(254, "Enter an email with 254 characters or fewer.")
  .refine(
    (value) => value === "" || z.email().safeParse(value).success,
    "Enter a valid email address or leave this field empty.",
  );

export const requestSchema = z.object({
  serviceId: z.enum(serviceIds, { message: "Choose a service." }),
  name: z
    .string()
    .trim()
    .min(2, "Enter a name with at least 2 characters.")
    .max(80, "Enter a name with 80 characters or fewer."),
  phone: phoneSchema,
  email: emailSchema,
  callbackPeriod: z.enum(callbackPeriods, { message: "Choose a callback preference." }),
  description: z
    .string()
    .trim()
    .min(10, "Share at least 10 characters about what you need.")
    .max(500, "Keep the description to 500 characters or fewer."),
});

export type RequestInput = z.infer<typeof requestSchema>;
export type ServiceId = RequestInput["serviceId"];
export type CallbackPeriod = RequestInput["callbackPeriod"];
