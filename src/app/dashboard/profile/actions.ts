"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/server/auth/guards";
import { prisma } from "@/server/db";
import { updateProfileSchema } from "@/lib/validations/profile";

/**
 * Update the signed-in user's display name.
 * Email is read-only; changing addresses requires re-verification and
 * is intentionally not supported by this action.
 */
export async function updateProfile(input: unknown): Promise<{ error?: string }> {
  const user = await requireUser({ onFail: "throw" });

  const parsed = updateProfileSchema.safeParse(input);
  if (!parsed.success) {
    return { error: "Please provide a valid name (1–80 characters)." };
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { name: parsed.data.name },
  });

  revalidatePath("/dashboard/profile");
  return {};
}
