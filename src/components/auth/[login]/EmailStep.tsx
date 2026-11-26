import Link from "next/link";

interface EmailStepProps {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  initialEmail: string;
}

export default function EmailStep({ onSubmit, initialEmail }: EmailStepProps) {
  return (
    <>
      <div className="mb-6">
        <span className="inline-block bg-[var(--brutal-pink)] text-white font-mono-brutal font-black text-[10px] tracking-wider uppercase px-3 py-1 rounded-lg border-[3px] border-[var(--brutal-dark)] shadow-brutal-sm mb-4 transform -rotate-1">
          AKSES PORTAL
        </span>
        <h1 className="font-display font-black text-3xl text-[var(--brutal-dark)] leading-none mb-2">
          Masuk
        </h1>
        <p className="text-sm font-semibold text-[var(--brutal-dark)]/80">
          Masukkan email untuk melanjutkan.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 mb-6">
        <div>
          <label htmlFor="email" className="block font-mono-brutal font-bold text-[11px] uppercase tracking-wider text-[var(--brutal-dark)] mb-1.5">
            Alamat Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={initialEmail}
            placeholder="nama@domain.com"
            className="input-brutal w-full px-4 py-3 bg-white text-[var(--brutal-dark)] font-semibold rounded-xl border-[3px] border-[var(--brutal-dark)] shadow-brutal-sm placeholder:text-gray-400 text-sm"
          />
        </div>

        <button
          type="submit"
          className="btn-brutal w-full bg-[var(--brutal-purple)] hover:bg-[var(--brutal-purple-hover)] text-white font-display font-black text-sm tracking-wide py-3.5 rounded-xl border-[3px] border-[var(--brutal-dark)] shadow-brutal flex items-center justify-center gap-2 cursor-pointer mt-2"
        >
          <span>Lanjutkan</span>
          <span className="text-lg">➔</span>
        </button>
      </form>

      <div className="text-center">
        <p className="text-xs font-bold text-[var(--brutal-dark)]/80">
          Belum punya akun?{" "}
          <Link href="/register" className="underline decoration-2 decoration-[var(--brutal-dark)] hover:text-[var(--brutal-purple)] transition-colors">
            Daftar di sini
          </Link>
        </p>
      </div>
    </>
  );
}