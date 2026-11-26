import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { env } from "@/lib/env/env";

const key = new TextEncoder().encode(env.SESSION_SECRET);

const SESSION_DURATION = "7d";

export type SessionPayload = {
  userId: string;
  jti: string;
};

export async function encrypt(userId: string, jti: string) {
  return new SignJWT({ userId, jti })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(SESSION_DURATION)
    .sign(key);
}

export async function decrypt(token: string): Promise<SessionPayload | null> {
  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });

    if (typeof payload.userId !== "string" || typeof payload.jti !== "string") {
      return null;
    }

    return { userId: payload.userId, jti: payload.jti };
  } catch {
    return null;
  }
}