// shared/register.schema.ts
import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().min(2),
    email: z.email("Invalid email"),
    password: z
      .string()
      .min(8, "Passwords do not match")
      .regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterInput = z.infer<typeof registerSchema>;
