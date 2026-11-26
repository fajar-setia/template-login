import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function BrandLogo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
    >
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--secondary)] text-[var(--brutal-dark)] border-2 border-[var(--border)] shadow-brutal-sm group-hover:-translate-y-0.5 transition-transform">
        <ShieldCheck className="w-5 h-5" strokeWidth={2.5} />
      </span>
      <span className="font-display font-black text-lg tracking-tight text-[var(--foreground)]">
        Portal<span className="text-[var(--primary)]">.</span>
      </span>
    </Link>
  );
}
