import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { rateLimit } from "@/lib/rate-limit/rate-limit";
import { loginSchema } from "@/lib/auth/schemas";
import { loginUser } from "@/lib/auth/service";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const limit = await rateLimit(`api-login:${ip}`, {
    limit: 5,
    windowSeconds: 60,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan. Coba lagi nanti." },
      { status: 429 }
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON tidak valid." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Data tidak valid" },
      { status: 400 }
    );
  }

  const emailLimit = await rateLimit(`api-login:email:${parsed.data.email}`, {
    limit: 5,
    windowSeconds: 60,
  });

  if (!emailLimit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan untuk email ini. Coba lagi nanti." },
      { status: 429 }
    );
  }

  const user = await loginUser({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (!user) {
    return NextResponse.json(
      { error: "Email atau password salah." },
      { status: 401 }
    );
  }

  return NextResponse.json({ id: user.id, name: user.name, email: user.email });
}