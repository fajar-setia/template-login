import Link from "next/link";
import BrandLogo from "@/components/branding/BrandLogo";
import AuthShowcase from "@/components/branding/AuthShowcase";
import ThemeToggle from "@/components/theme/ThemeToggle";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 py-4 bg-[var(--surface)]/95 backdrop-blur-sm border-b-[3px] border-[var(--border)]">
        <nav className="max-w-[1160px] mx-auto flex items-center justify-between gap-4">
          <BrandLogo />
          <div className="flex items-center gap-3 text-sm font-bold">
            <Link
              href="/login"
              className="px-3 py-1.5 rounded-lg text-[var(--foreground)] hover:bg-[var(--surface-muted)] transition-colors"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="px-3.5 py-1.5 rounded-lg bg-[var(--secondary)] text-[var(--brutal-dark)] border-2 border-[var(--border)] shadow-brutal-sm hover:-translate-y-0.5 transition-transform"
            >
              Daftar
            </Link>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-[1040px] grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <AuthShowcase />
          <div className="flex justify-center lg:justify-end w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
