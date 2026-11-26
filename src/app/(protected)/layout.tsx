import { requireUser } from "@/lib/auth/guards";
import { logoutAction } from "@/app/actions/auth";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="min-h-screen bg-[#f7f6f3]">
      <header className="border-b border-[#eaeaea] bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-[#111111]">App</span>

          <div className="flex items-center gap-4">
            <span className="text-sm text-[#787774]">{user.email}</span>
            <form action={logoutAction}>
              <button
                type="submit"
                className="text-sm font-medium text-[#111111] hover:text-[#787774] transition-colors"
              >
                Keluar
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {children}
      </main>
    </div>
  );
}