import Image from "next/image";


const About = () => {
  return (
    <div>
      <main className="bg-[#f5f6f8] min-h-screen">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="relative overflow-hidden rounded-[40px] h-[500px]">
            <Image
              src="/image1.jpeg"
              alt="Luxury Real Estate"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-black/50" />

            <div className="absolute inset-0 flex items-center">
              <div className="max-w-2xl px-12 text-white">
                <p className="uppercase tracking-[6px] text-sm mb-4">
                  About EstatePulse
                </p>

                <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                  Helping clients find exceptional homes since day one
                </h1>

                <p className="text-lg text-gray-200 leading-relaxed">
                  We connect buyers, sellers, and investors with premium
                  properties while delivering unmatched expertise and
                  personalized service.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Company Story */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="uppercase tracking-[4px] text-sm text-gray-500">
                Our Story
              </span>

              <h2 className="text-4xl font-bold text-[#020826] mt-4 mb-6">
                Real estate advisors dedicated to creating value
              </h2>

              <p className="text-gray-600 leading-8 mb-6">
                EstatePulse was founded with a simple mission: to make luxury
                real estate transactions seamless, transparent, and rewarding.
                Over the years, we have helped hundreds of clients discover
                extraordinary properties while building long-term relationships
                based on trust.
              </p>

              <p className="text-gray-600 leading-8">
                Whether you are purchasing your dream home, selling a valuable
                property, or seeking investment opportunities, our team provides
                expert guidance throughout every step of the journey.
              </p>
            </div>

            <div className="relative h-[500px] rounded-[32px] overflow-hidden">
              <Image
                src="/image2.jpeg"
                alt="Our Team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="bg-[#020826] py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <h3 className="text-5xl font-bold text-white">500+</h3>
                <p className="text-gray-300 mt-3">Properties Sold</p>
              </div>

              <div>
                <h3 className="text-5xl font-bold text-white">$1B+</h3>
                <p className="text-gray-300 mt-3">Transaction Volume</p>
              </div>

              <div>
                <h3 className="text-5xl font-bold text-white">15+</h3>
                <p className="text-gray-300 mt-3">Years Experience</p>
              </div>

              <div>
                <h3 className="text-5xl font-bold text-white">98%</h3>
                <p className="text-gray-300 mt-3">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <span className="uppercase tracking-[4px] text-sm text-gray-500">
              Why Choose Us
            </span>

            <h2 className="text-4xl font-bold text-[#020826] mt-4">
              Our Core Values
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-[28px] p-8 shadow-sm">
              <h3 className="text-2xl font-semibold mb-4">Integrity</h3>

              <p className="text-gray-600 leading-7">
                Honest advice and complete transparency in every transaction.
              </p>
            </div>

            <div className="bg-white rounded-[28px] p-8 shadow-sm">
              <h3 className="text-2xl font-semibold mb-4">Excellence</h3>

              <p className="text-gray-600 leading-7">
                Delivering premium service and exceptional market expertise.
              </p>
            </div>

            <div className="bg-white rounded-[28px] p-8 shadow-sm">
              <h3 className="text-2xl font-semibold mb-4">Relationships</h3>

              <p className="text-gray-600 leading-7">
                Building long-lasting partnerships with our clients.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-6 pb-24">
          <div className="bg-[#020826] rounded-[40px] p-12 md:p-20 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to find your next property?
            </h2>

            <p className="text-gray-300 max-w-2xl mx-auto mb-10">
              Connect with our advisors and discover luxury homes, investment
              opportunities, and personalized real estate solutions.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-[#020826] px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
                Schedule Consultation
              </button>

              <button className="border border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-[#020826] transition">
                Browse Properties
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default About;
