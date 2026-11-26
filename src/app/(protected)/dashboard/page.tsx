export default function DashboardPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold tracking-tight text-[#111111] mb-6">
        Dashboard
      </h1>

      <div className="grid gap-4 sm:grid-cols-2">
        <article className="bg-white border border-[#eaeaea] rounded-xl p-6">
          <h2 className="text-sm font-medium text-[#111111] mb-2">Status sesi</h2>
          <p className="text-sm text-[#787774]">
            Anda masuk dengan aman. Sesi disimpan di Redis.
          </p>
        </article>

        <article className="bg-white border border-[#eaeaea] rounded-xl p-6">
          <h2 className="text-sm font-medium text-[#111111] mb-2">Keamanan</h2>
          <p className="text-sm text-[#787774]">
            Cookie httpOnly, sameSite lax, dan rate limit aktif.
          </p>
        </article>
      </div>
    </section>
  );
}