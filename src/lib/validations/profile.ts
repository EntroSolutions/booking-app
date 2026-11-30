import { z } from "zod";

/**
 * Validation schemas for user profile updates.
 * Email is intentionally not editable: changing an address requires
 * re-verification and is out of scope for the profile form.
 */

export const updateProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(80, "Name must be 80 characters or fewer"),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
