import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { rateLimit } from "@/lib/rate-limit/rate-limit";
import { registerSchema } from "@/lib/auth/schemas";
import { registerUser } from "@/lib/auth/service";
import { createSession } from "@/lib/session/session";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const limit = await rateLimit(`api-register:${ip}`, {
    limit: 3,
    windowSeconds: 60,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak pendaftaran. Coba lagi nanti." },
      { status: 429 }
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON tidak valid." }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Data tidak valid" },
      { status: 400 }
    );
  }

  try {
    const user = await registerUser({
      name: parsed.data.name,
      email: parsed.data.email,
      password: parsed.data.password,
    });

    await createSession(user.id);

    return NextResponse.json(
      { id: user.id, name: user.name, email: user.email },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Error && error.message === "EMAIL_DIGUNAKAN") {
      return NextResponse.json({ error: "Email sudah digunakan." }, { status: 409 });
    }

    return NextResponse.json({ error: "Terjadi kesalahan." }, { status: 500 });
  }
}