import { z } from "zod";

export const signInSchema = z.object({
  email: z
    .string(),
  password: z
    .string()
}) satisfies z.ZodType<{
  email: string,
  password: string
}>;

export type SignInFormValues = z.infer<typeof signInSchema>;
