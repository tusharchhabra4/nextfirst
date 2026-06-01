export default function ContactPage() {
  return (
    <main className="bg-[#f5f6f8] min-h-screen">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-[#020826] rounded-[40px] py-10 px-8 md:px-16 text-center">
          <p className="uppercase tracking-[4px] text-sm text-gray-300 mb-4">
            Contact Us
          </p>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Let's Start a Conversation
          </h1>

          <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-8">
            Whether you're buying, selling, renting, or investing, our real
            estate experts are here to help you make the right move.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="bg-white rounded-[32px] p-8 md:p-10 shadow-sm">
            <h2 className="text-3xl font-bold text-[#020826] mb-8">
              Get In Touch
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="font-semibold text-lg mb-2">Office Address</h3>
                <p className="text-gray-600">
                  123 Business Avenue, New Delhi, India 110001
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Phone Number</h3>
                <p className="text-gray-600">+91 98765 43210</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Email Address</h3>
                <p className="text-gray-600">contact@estatepulse.com</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Working Hours</h3>
                <p className="text-gray-600">Monday - Saturday</p>
                <p className="text-gray-600">9:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-[32px] p-8 md:p-10 shadow-sm">
            <h2 className="text-3xl font-bold text-[#020826] mb-8">
              Send Us a Message
            </h2>

            <form className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#020826]"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#020826]"
                />
              </div>

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#020826]"
              />

              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#020826]">
                <option>Select Service</option>
                <option>Buy Property</option>
                <option>Sell Property</option>
                <option>Rent Property</option>
                <option>Property Investment</option>
              </select>

              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none resize-none focus:border-[#020826]"
              />

              <button
                type="submit"
                className="w-full bg-[#020826] text-white py-4 rounded-xl font-semibold hover:bg-[#0a1140] transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
