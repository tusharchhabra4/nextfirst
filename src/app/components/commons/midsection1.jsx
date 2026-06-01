import React from 'react'

const MidSection = () => {
  return (
    <section
      id="properties"
      className="relative overflow-hidden rounded-[2rem] bg-slate-900 text-white shadow-[0_35px_80px_-35px_rgba(15,23,42,0.75)]"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-slate-950/65" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-16">
        <div className="max-w-2xl space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-200/80">
            Featured property
          </p>
          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            Luxury waterfront homes with unforgettable views
          </h2>
          <p className="text-base leading-8 text-slate-200/90">
            Explore curated residences, smart investment opportunities, and premium local amenities in the heart of the city.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-white/90"
            >
              Schedule a viewing
            </a>
            <a
              href="#listings"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/15"
            >
              View listings
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MidSection
