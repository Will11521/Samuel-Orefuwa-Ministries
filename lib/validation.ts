import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().email({ message: "Enter a valid email" }).min(5),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
