

export default function MCSCertified() {
  return (
    <section className="py-16 px-6 md:px-20 bg-gray-50">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Image */}
        <div className="flex justify-center">
          <img
            src="https://www.cd-me.com/wp-content/uploads/2025/03/mcs_certified.png"
            alt="MCS Certified"
            className="max-w-md w-full h-auto"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-snug">
            MCS Certified <br /> Solar Panel Installers
          </h2>

          <p className="text-gray-700 mb-4">
            Our team is a fully accredited and approved solar panel installer.
            We are MCS, RECC and NICEIC registered and proud holders of TrustMark
            certification. Our experienced team is available to install solar PV
            panels and battery storage systems so you can take advantage of
            renewable energy.
          </p>

          <p className="text-gray-700 mb-6">
            We offer competitive and reliable solar energy solutions for all
            properties across the Warwickshire, West Midlands and Leicestershire
            area.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="/solar-quote/"
              className="px-6 py-3 rounded-full bg-gray-900 text-white font-semibold hover:bg-gray-700 transition"
            >
              Get a Free Quote
            </a>
            <a
              href="/contact-us/"
              className="px-6 py-3 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition"
            >
              Speak to Our Experts
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}