import { KeyRound, Lock, Zap } from "lucide-react";

const FEATURES = [
  {
    icon: Lock,
    title: "Sesi Multi-Device Aman",
    description: "Token JWT HS256 dengan JTI unik tersimpan terisolasi di Redis.",
    badgeBg: "bg-[var(--secondary)]",
  },
  {
    icon: Zap,
    title: "Rate Limiting Atomik",
    description: "Perlindungan brute-force berbasis IP & email menggunakan Redis Lua.",
    badgeBg: "bg-[var(--accent)] text-white",
  },
  {
    icon: KeyRound,
    title: "Validasi Ketat Server-Side",
    description: "Enforce otorisasi di server, cookie httpOnly, dan header keamanan.",
    badgeBg: "bg-[var(--primary)] text-white",
  },
];

export default function AuthShowcase() {
  return (
    <aside className="hidden lg:flex flex-col justify-between p-8 rounded-2xl bg-[var(--surface)] border-[3px] border-[var(--border)] shadow-brutal-lg max-w-[480px] w-full">
      <div>
        <span className="inline-block bg-[var(--secondary)] text-[var(--brutal-dark)] font-mono-brutal font-bold text-[11px] uppercase tracking-wider px-3 py-1 rounded-lg border-2 border-[var(--border)] shadow-brutal-sm mb-6">
          AUTHENTICATION PLATFORM
        </span>

        <h2 className="font-display font-black text-4xl leading-[1.1] text-[var(--foreground)] mb-4">
          Akses cepat,{" "}
          <span className="inline-block bg-[var(--primary)] text-white px-2 py-0.5 rounded-md border-2 border-[var(--border)] shadow-brutal-sm">
            keamanan
          </span>{" "}
          tanpa kompromi.
        </h2>

        <p className="text-sm font-medium text-[var(--muted)] leading-relaxed mb-8">
          Fondasi autentikasi modern dengan Next.js App Router, PostgreSQL, Prisma,
          dan Redis session store yang siap digunakan untuk produk SaaS Anda.
        </p>
      </div>

      <div className="space-y-4">
        {FEATURES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[var(--surface-muted)] border-2 border-[var(--border)]"
            >
              <span
                className={`inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-lg border-2 border-[var(--border)] shadow-brutal-sm ${item.badgeBg}`}
              >
                <Icon className="w-4 h-4" strokeWidth={2.5} />
              </span>
              <div>
                <h3 className="font-display font-bold text-sm text-[var(--foreground)]">
                  {item.title}
                </h3>
                <p className="text-xs text-[var(--muted)] mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
