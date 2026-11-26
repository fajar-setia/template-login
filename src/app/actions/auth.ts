"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { registerSchema } from "@/lib/auth/schemas";
import { loginSchema } from "@/lib/auth/schemas";
import { rateLimit } from "@/lib/rate-limit/rate-limit";
import { registerUser } from "@/lib/auth/service";
import { loginUser } from "@/lib/auth/service";
import { createSession, deleteSession } from "@/lib/session/session";

export type AuthActionResult = {
  error?: string;
};

export async function registerAction(
  _prev: AuthActionResult | undefined,
  formData: FormData
): Promise<AuthActionResult | undefined> {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0] ?? "local";
  const limit = await rateLimit(`register:${ip}`, { limit: 3, windowSeconds: 60 });

  if (!limit.allowed) {
    return { error: "Terlalu banyak pendaftaran. Coba lagi nanti." };
  }

  const parsed = registerSchema.safeParse({
    name,
    email,
    password,
    confirmPassword,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Data tidak valid" };
  }

  try {
    const user = await registerUser({
      name: parsed.data.name,
      email: parsed.data.email,
      password: parsed.data.password,
    });

    await createSession(user.id);
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_DIGUNAKAN") {
      return { error: "Email sudah digunakan." };
    }
    return { error: "Gagal mendaftar." };
  }

  redirect("/dashboard");
}

export async function loginAction(
  _prev: AuthActionResult | undefined,
  formData: FormData
): Promise<AuthActionResult | undefined> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const nextRaw = String(formData.get("next") ?? "");

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const ipLimit = await rateLimit(`login:${ip}`, { limit: 5, windowSeconds: 60 });

  if (!ipLimit.allowed) {
    return { error: "Terlalu banyak percobaan. Coba lagi nanti." };
  }

  const parsed = loginSchema.safeParse({ email, password });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Data tidak valid" };
  }

  const emailLimit = await rateLimit(`login:email:${parsed.data.email}`, {
    limit: 5,
    windowSeconds: 60,
  });

  if (!emailLimit.allowed) {
    return { error: "Terlalu banyak percobaan untuk email ini. Coba lagi nanti." };
  }

  const user = await loginUser({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (!user) {
    return { error: "Email atau password salah." };
  }

  const safeNext =
    nextRaw.startsWith("/") && !nextRaw.startsWith("//") ? nextRaw : "/dashboard";

  redirect(safeNext);
}

export async function logoutAction(): Promise<void> {
  await deleteSession();
  redirect("/login");
}