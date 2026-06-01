export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
      <div className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-900/90 px-10 py-12 text-center shadow-[0_35px_80px_-35px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/20 bg-white/10">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-white border-slate-500"></div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Loading</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Preparing your property view</h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
            EstatePulse is fetching the latest listings and details — just a moment.
          </p>
        </div>
      </div>
    </main>
  )
}
