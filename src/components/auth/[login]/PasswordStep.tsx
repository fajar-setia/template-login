"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordStepProps {
  action: (formData: FormData) => void;
  pending: boolean;
  state: { error?: string } | undefined;
  email: string;
  next?: string;
  onBack: () => void;
}

export default function PasswordStep({ action, pending, state, email, next, onBack }: PasswordStepProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={onBack}
        className="btn-brutal mb-4 flex items-center gap-1.5 font-mono-brutal font-bold text-xs text-[var(--brutal-dark)]/80 hover:text-[var(--brutal-dark)] bg-white px-3 py-1.5 rounded-lg border-[3px] border-[var(--brutal-dark)] shadow-brutal-sm cursor-pointer"
      >
        <span>←</span> Kembali
      </button>

      <div className="mb-6">
        <h1 className="font-display font-black text-3xl text-[var(--brutal-dark)] leading-none mb-3">
          Kata Sandi
        </h1>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[var(--brutal-dark)]/80">Akun:</span>
          <span className="font-mono-brutal text-xs font-bold bg-[var(--brutal-yellow)] px-2 py-1 rounded-md border-2 border-[var(--brutal-dark)] shadow-brutal-sm truncate max-w-[200px]">
            {email}
          </span>
        </div>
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

      <form action={action} className="space-y-4 mb-2">
        <input type="hidden" name="email" value={email} />
        {next && <input type="hidden" name="next" value={next} />}

        <div>
          <label htmlFor="password" className="block font-mono-brutal font-bold text-[11px] uppercase tracking-wider text-[var(--brutal-dark)] mb-1.5">
            Masukkan Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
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

        <button
          type="submit"
          disabled={pending}
          className="btn-brutal w-full bg-[var(--brutal-dark)] hover:bg-black text-white font-display font-black text-sm tracking-wide py-3.5 rounded-xl border-[3px] border-[var(--brutal-dark)] shadow-brutal flex items-center justify-center gap-2 cursor-pointer mt-2"
        >
          {pending ? (
            <span className="font-mono-brutal animate-pulse">MEMPROSES...</span>
          ) : (
            <>
              <span>Masuk Sekarang</span>
              <span className="text-lg">➔</span>
            </>
          )}
        </button>
      </form>
    </>
  );
}