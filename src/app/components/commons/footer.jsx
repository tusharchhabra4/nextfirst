
const Footer = () => {
  return (
    <footer className="border-tborder-slate-200/80 bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white text-slate-950 shadow-lg shadow-slate-950/10">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6">
                  <path d="M6 22V12H12V22H6Z" fill="currentColor" />
                  <path d="M12 24V8H20V24H12Z" fill="currentColor" />
                  <path d="M20 18V14H26V18H20Z" fill="currentColor" />
                </svg>
              </span>
              <div>
                <p className="text-lg font-semibold text-white">EstatePulse</p>
                <p className="text-sm text-slate-400">Real estate advisors & market experts</p>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              EstatePulse helps buyers, sellers, and investors discover premium homes, trusted agents, and personalized market insights.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
              Explore
            </h2>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a href="/" className="transition hover:text-white">
                  Property listings
                </a>
              </li>
              <li>
                <a href="/services" className="transition hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#agents" className="transition hover:text-white">
                  Meet the team
                </a>
              </li>
              <li>
                <a href="/contact" className="transition hover:text-white">
                  Contact us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
              Contact
            </h2>
            <div className="space-y-3 text-sm text-slate-400">
              <p>Phone: <span className="text-white">+1 (800) 555-0199</span></p>
              <p>Email: <a href="mailto:hello@estatepulse.com" className="transition hover:text-white">hello@estatepulse.com</a></p>
              <p>Office: 682 Market Street, San Francisco, CA</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 EstatePulse. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#privacy" className="transition hover:text-white">
              Privacy Policy
            </a>
            <a href="#terms" className="transition hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
