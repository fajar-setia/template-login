import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("server-only", () => ({}));

process.env.DATABASE_URL = "postgresql://user:pass@localhost:5432/testdb";
process.env.SESSION_SECRET = "super-secret-test-key-minimum-32-characters-long";

const mockEval = vi.fn();
vi.mock("@/lib/redis/redis", () => ({
  redis: {
    eval: mockEval,
    setex: vi.fn(),
    get: vi.fn(),
    del: vi.fn(),
  },
}));

describe("Auth Schemas", () => {
  it("validates registerSchema with matching passwords and normalizes email", async () => {
    const { registerSchema } = await import("@/lib/auth/schemas");
    const result = registerSchema.safeParse({
      name: "  Budi Santoso  ",
      email: "Budi@Example.COM",
      password: "password123",
      confirmPassword: "password123",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Budi Santoso");
      expect(result.data.email).toBe("budi@example.com");
    }
  });

  it("rejects registerSchema when passwords do not match", async () => {
    const { registerSchema } = await import("@/lib/auth/schemas");
    const result = registerSchema.safeParse({
      name: "Budi",
      email: "budi@example.com",
      password: "password123",
      confirmPassword: "password456",
    });
    expect(result.success).toBe(false);
  });

  it("rejects loginSchema with empty password", async () => {
    const { loginSchema } = await import("@/lib/auth/schemas");
    const result = loginSchema.safeParse({
      email: "budi@example.com",
      password: "",
    });
    expect(result.success).toBe(false);
  });
});

describe("Session Token (encrypt / decrypt)", () => {
  it("encrypts and decrypts userId and jti", async () => {
    const { encrypt, decrypt } = await import("@/lib/session/token");
    const token = await encrypt("user-uuid-123", "jti-uuid-456");
    const payload = await decrypt(token);
    expect(payload).toEqual({ userId: "user-uuid-123", jti: "jti-uuid-456" });
  });

  it("returns null for invalid or empty token", async () => {
    const { decrypt } = await import("@/lib/session/token");
    expect(await decrypt("")).toBeNull();
    expect(await decrypt("invalid.jwt.token")).toBeNull();
  });
});

describe("Atomic Redis Rate Limiter", () => {
  beforeEach(() => {
    mockEval.mockReset();
  });

  it("allows requests within limit and returns remaining count", async () => {
    mockEval.mockResolvedValueOnce([1, 60]);
    const { rateLimit } = await import("@/lib/rate-limit/rate-limit");
    const res = await rateLimit("login:127.0.0.1", { limit: 5, windowSeconds: 60 });
    expect(res.allowed).toBe(true);
    expect(res.remaining).toBe(4);
    expect(mockEval).toHaveBeenCalledTimes(1);
  });

  it("blocks requests exceeding limit", async () => {
    mockEval.mockResolvedValueOnce([6, 45]);
    const { rateLimit } = await import("@/lib/rate-limit/rate-limit");
    const res = await rateLimit("login:127.0.0.1", { limit: 5, windowSeconds: 60 });
    expect(res.allowed).toBe(false);
    expect(res.remaining).toBe(0);
  });
});
