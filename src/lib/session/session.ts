import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { decrypt, encrypt } from "@/lib/session/token";
import { redis } from "@/lib/redis/redis";

const SESSION_COOKIE = "session";
const SESSION_PREFIX = "session:";
const SESSION_DURATION = 7 * 24 * 60 * 60;

function sessionKey(userId: string, jti: string) {
  return `${SESSION_PREFIX}${userId}:${jti}`;
}

export async function createSession(userId: string) {
  const jti = crypto.randomUUID();
  const token = await encrypt(userId, jti);

  await redis.setex(sessionKey(userId, jti), SESSION_DURATION, token);

  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION,
  });
}

export async function deleteSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    const payload = await decrypt(token);

    if (payload) {
      await redis.del(sessionKey(payload.userId, payload.jti));
    }
  }

  cookieStore.delete(SESSION_COOKIE);
}

export async function getValidatedUserId(token: string) {
  const payload = await decrypt(token);

  if (!payload) {
    return null;
  }

  const stored = await redis.get(sessionKey(payload.userId, payload.jti));

  if (stored !== token) {
    return null;
  }

  return payload.userId;
}