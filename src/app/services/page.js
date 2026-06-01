import Image from "next/image";

 function Services() {
  const services = [
    {
      title: "Property Sales",
      description:
        "Expert guidance for buying and selling luxury residential and commercial properties.",
      icon: "🏡",
    },
    {
      title: "Property Investment",
      description:
        "Discover high-performing real estate investment opportunities tailored to your goals.",
      icon: "📈",
    },
    {
      title: "Market Analysis",
      description:
        "Data-driven insights and market research to maximize property value and returns.",
      icon: "📊",
    },
    {
      title: "Property Management",
      description:
        "Comprehensive property management solutions for landlords and investors.",
      icon: "🏢",
    },
    {
      title: "Luxury Home Consulting",
      description:
        "Personalized assistance in finding exclusive luxury residences.",
      icon: "✨",
    },
    {
      title: "Relocation Services",
      description:
        "Smooth relocation support for families and professionals moving to a new city.",
      icon: "🚚",
    },
  ];

  return (
    <main className="bg-[#f5f6f8] min-h-screen">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="relative h-[550px] overflow-hidden rounded-[40px]">
          <Image
            src="/image3.avif"
            alt="Real Estate Services"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/55" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-3xl px-12 text-white">
              <p className="uppercase tracking-[6px] text-sm mb-4">
                Our Services
              </p>

              <h1 className="text-6xl font-bold leading-tight mb-6">
                Real estate expertise designed around your goals
              </h1>

              <p className="text-lg text-gray-200 leading-8">
                From luxury home purchases to investment strategies,
                EstatePulse delivers personalized real estate solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-6 py-5">
        <div className="text-center max-w-3xl mx-auto">
          <span className="uppercase tracking-[4px] text-sm text-gray-500">
            What We Offer
          </span>

          <h2 className="text-4xl font-bold text-[#020826] mt-4 mb-6">
            Comprehensive Real Estate Solutions
          </h2>

          <p className="text-gray-600 leading-8">
            Whether you're buying, selling, investing, or managing properties,
            our team provides expert guidance and personalized service every
            step of the way.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-[30px] p-8 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="text-5xl mb-6">{service.icon}</div>

              <h3 className="text-2xl font-semibold text-[#020826] mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-[#020826] py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <span className="uppercase tracking-[4px] text-gray-400 text-sm">
              Our Process
            </span>

            <h2 className="text-4xl font-bold text-white mt-4">
              How We Work
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">

            {[
              "Consultation",
              "Property Search",
              "Negotiation",
              "Closing Deal",
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="h-20 w-20 rounded-full bg-white text-[#020826] flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {index + 1}
                </div>

                <h3 className="text-white text-xl font-semibold mb-3">
                  {step}
                </h3>

                <p className="text-gray-400">
                  Professional guidance through every stage.
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <Image
              src="/image4.webp"
              alt="EstatePulse Team"
              width={700}
              height={600}
              className="rounded-[50%] height-full object-cover"
            />
          </div>

          <div>
            <span className="uppercase tracking-[4px] text-sm text-gray-500">
              Why EstatePulse
            </span>

            <h2 className="text-4xl font-bold text-[#020826] mt-4 mb-8">
              Trusted advisors with deep market expertise
            </h2>

            <ul className="space-y-6">
              <li className="flex gap-4">
                <span className="text-2xl">✓</span>
                <p>Personalized property recommendations.</p>
              </li>

              <li className="flex gap-4">
                <span className="text-2xl">✓</span>
                <p>Exclusive access to premium listings.</p>
              </li>

              <li className="flex gap-4">
                <span className="text-2xl">✓</span>
                <p>Strong negotiation and closing expertise.</p>
              </li>

              <li className="flex gap-4">
                <span className="text-2xl">✓</span>
                <p>Dedicated support from start to finish.</p>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-[#020826] rounded-[40px] p-16 text-center">

          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to work with our experts?
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto mb-10">
            Schedule a consultation today and discover how EstatePulse
            can help you achieve your real estate goals.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-white text-[#020826] px-8 py-4 rounded-full font-semibold">
              Schedule Consultation
            </button>

            <button className="border border-white text-white px-8 py-4 rounded-full">
              Browse Properties
            </button>
          </div>

        </div>
      </section>
    </main>
  );
}


export default Services