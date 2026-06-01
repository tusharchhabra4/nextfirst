import Link from "next/link"

const Navbar = () => {
  return (
         <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl shadow-sm shadow-slate-900/5"> 
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-950 text-white shadow-lg shadow-slate-950/20">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6">
              <path d="M6 22V12H12V22H6Z" fill="currentColor" />
              <path d="M12 24V8H20V24H12Z" fill="currentColor" />
              <path d="M20 18V14H26V18H20Z" fill="currentColor" />
            </svg>
          </span>
          <div>
            <p className="text-lg font-semibold text-slate-950">EstatePulse</p>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
              Real Estate Advisors
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
          <Link href="/" className="transition hover:text-slate-950">
            Home
          </Link>
          <Link href="/about" className="transition hover:text-slate-950">
            About Us
          </Link>
          <Link href="/services" className="transition hover:text-slate-950">
            Services
          </Link>
          <Link href="/contact" className="transition hover:text-slate-950">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
         
          <Link
            href="/components/commons/midsection2"

            className="inline-flex rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Browse Homes
          </Link>
        </div>
      </div>
      </header>
  )
}

export default Navbar
