import { z } from "zod";
import { ShippingAddress } from "@/interfaces/ShippingAddress";

export const addressSchema = z.object({
  details: z
    .string()
    .trim()
    .min(10, "Address details must be at least 10 characters")
    .max(200, "Address details must be at most 200 characters"),
  phone: z
    .string()
    .trim()
    .regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number (e.g. 01012345678)"),
  city: z
    .string()
    .trim()
    .min(2, "City must be at least 2 characters")
    .max(50, "City must be at most 50 characters"),
}) satisfies z.ZodType<ShippingAddress>;

export type AddressFormValues = z.infer<typeof addressSchema>;
