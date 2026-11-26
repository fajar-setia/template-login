import "server-only";
import { redis } from "@/lib/redis/redis";

const RATE_LIMIT_PREFIX = "rate-limit:";

type RateLimitOptions = {
  /** Jumlah maksimal request */
  limit: number;
  /** Jendela waktu dalam detik */
  windowSeconds: number;
};

const RATE_LIMIT_SCRIPT = `
local current = redis.call("INCR", KEYS[1])
if current == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[1])
end
local ttl = redis.call("TTL", KEYS[1])
return { current, ttl }
`;

export async function rateLimit(key: string, options: RateLimitOptions) {
  const { limit, windowSeconds } = options;
  const rateKey = `${RATE_LIMIT_PREFIX}${key}`;

  const [count, ttl] = (await redis.eval(
    RATE_LIMIT_SCRIPT,
    1,
    rateKey,
    windowSeconds
  )) as [number, number];

  return {
    allowed: count <= limit,
    remaining: Math.max(0, limit - count),
    resetAt: Math.floor(Date.now() / 1000) + Math.max(0, ttl),
  };
}