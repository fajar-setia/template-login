"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { registerAction } from "@/app/actions/auth";

type ActionResult = { error?: string };

export default function RegisterForm() {
  const [state, action, pending] = useActionState<ActionResult | undefined, FormData>(
    registerAction,
    undefined
  );
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <section className="flex justify-center py-4 px-4 w-full">
      <div className="w-full max-w-[420px] p-8 bg-lime-500 border-2 border-gray-200 shadow-[8px_8px_0px_0px_#000000] rounded-[12px]">
        <div className="mb-6">
          <span className="inline-block bg-[var(--brutal-pink)] text-white font-mono-brutal font-black text-[10px] tracking-wider uppercase px-3 py-1 rounded-lg border-[3px] border-[var(--brutal-dark)] shadow-brutal-sm mb-4 transform -rotate-1">
            AKUN BARU
          </span>
          <h1 className="font-display font-black text-3xl text-[var(--brutal-dark)] leading-none mb-2">
            Daftar
          </h1>
          <p className="text-sm font-semibold text-[var(--brutal-dark)]/80">
            Buat akun baru untuk mengakses portal.
          </p>
        </div>

        {state?.error && (
          <div
            role="alert"
            aria-live="polite"
            className="mb-4 p-3 bg-red-50 rounded-xl border-[3px] border-[var(--brutal-dark)] shadow-brutal-sm text-xs font-bold text-red-700 flex items-center gap-2"
          >
            <span>⚠️</span> {state.error}
          </div>
        )}

        <form action={action} className="space-y-4 mb-6">
          <div>
            <label
              htmlFor="name"
              className="block font-mono-brutal font-bold text-[11px] uppercase tracking-wider text-[var(--brutal-dark)] mb-1.5"
            >
              Nama Lengkap
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Nama Anda"
              className="input-brutal w-full px-4 py-3 bg-white text-[var(--brutal-dark)] font-semibold rounded-xl border-[3px] border-[var(--brutal-dark)] shadow-brutal-sm placeholder:text-gray-400 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-mono-brutal font-bold text-[11px] uppercase tracking-wider text-[var(--brutal-dark)] mb-1.5"
            >
              Alamat Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="nama@domain.com"
              className="input-brutal w-full px-4 py-3 bg-white text-[var(--brutal-dark)] font-semibold rounded-xl border-[3px] border-[var(--brutal-dark)] shadow-brutal-sm placeholder:text-gray-400 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block font-mono-brutal font-bold text-[11px] uppercase tracking-wider text-[var(--brutal-dark)] mb-1.5"
            >
              Password (min. 8 karakter)
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                autoComplete="new-password"
                placeholder="••••••••"
                className="input-brutal w-full px-4 py-3 pr-11 bg-white text-[var(--brutal-dark)] font-semibold rounded-xl border-[3px] border-[var(--brutal-dark)] shadow-brutal-sm placeholder:text-gray-400 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--brutal-dark)]/70 hover:text-[var(--brutal-dark)] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block font-mono-brutal font-bold text-[11px] uppercase tracking-wider text-[var(--brutal-dark)] mb-1.5"
            >
              Konfirmasi Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirm ? "text" : "password"}
                required
                minLength={8}
                autoComplete="new-password"
                placeholder="••••••••"
                className="input-brutal w-full px-4 py-3 pr-11 bg-white text-[var(--brutal-dark)] font-semibold rounded-xl border-[3px] border-[var(--brutal-dark)] shadow-brutal-sm placeholder:text-gray-400 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label={showConfirm ? "Sembunyikan konfirmasi password" : "Lihat konfirmasi password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--brutal-dark)]/70 hover:text-[var(--brutal-dark)] cursor-pointer"
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={pending}
            className="btn-brutal w-full bg-[var(--brutal-dark)] hover:bg-black text-white font-display font-black text-sm tracking-wide py-3.5 rounded-xl border-[3px] border-[var(--brutal-dark)] shadow-brutal flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            {pending ? (
              <span className="font-mono-brutal animate-pulse">MEMPROSES...</span>
            ) : (
              <>
                <span>Daftar Sekarang</span>
                <span className="text-lg">➔</span>
              </>
            )}
          </button>
        </form>

        <div className="text-center">
          <p className="text-xs font-bold text-[var(--brutal-dark)]/80">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="underline decoration-2 decoration-[var(--brutal-dark)] hover:text-[var(--brutal-purple)] transition-colors"
            >
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
