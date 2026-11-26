import "server-only";
import { cookies } from "next/headers";
import { getValidatedUserId } from "@/lib/session/session";
import { prisma } from "@/lib/prisma/prisma";

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;

  if (!token) {
    return null;
  }

  const userId = await getValidatedUserId(token);

  if (!userId) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  return user;
}