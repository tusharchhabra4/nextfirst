
export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-900 px-6 py-20 text-white">
      <div className="w-full max-w-3xl rounded-[2rem] border border-white/10 bg-slate-950/90 p-10 shadow-[0_35px_80px_-35px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        <div className="space-y-8 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Page not found</p>
          <h1 className="text-6xl font-semibold tracking-tight text-white sm:text-7xl">
            404
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            The page you are looking for doesn’t exist or has been moved. Let’s get you back to the estate listings.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/"
              className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              Return Home
            </a>
            <a
              href="/"
              className="inline-flex rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/10"
            >
              Browse Properties
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
