import React from "react";

export default function HeroSection() {
  return (
    <section
      className="relative bg-cover bg-top mt-10 text-center text-white"
      style={{
        backgroundImage:
          "url('https://www.cd-me.com/wp-content/uploads/2025/03/Banner-bg-.png')",
      }}
    >
      {/* Overlay to make text readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/60 to-red-600/60"></div>

      <div className="relative max-w-4xl mx-auto px-6 py-20">
        {/* Social Icons */}
        <div className="flex justify-center space-x-4 mb-6">
          <a
            href="#"
            className="bg-red-600 hover:bg-red-800 text-white p-2 rounded"
          >
            <i className="fab fa-facebook-f"></i>
          </a>
          <a
            href="#"
            className="bg-red-600 hover:bg-red-800 text-white p-2 rounded"
          >
            <i className="fab fa-instagram"></i>
          </a>
        </div>

        {/* Heading */}
        <h1 className="text-3xl text-gray-900 md:text-5xl font-bold leading-tight mb-4">
          <span className="text-red-800">EXPERTS</span > IN RENEWABLES & ELECTRICAL
          SERVICES
        </h1>

        {/* Description */}
        <p className="text-gray-700 mb-8 text-sm md:text-base">
          Reliable and energy-efficient solutions for homes and businesses. For
          solar PV systems, air source heat pumps, EV chargers and electrical
          work, we’ve got you covered.
        </p>

        {/* Buttons */}
        <div className="flex justify-center space-x-4 mb-12">
          <a
            href="/solar-quote"
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md shadow font-semibold"
          >
            SOLAR PANELS
          </a>
          <a
            href="/contact-us"
            className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-md shadow font-semibold"
          >
            BATTERY STORAGE
          </a>
        </div>

        {/* Bottom Section */}
        <div className="bg-red-700 bg-opacity-90 text-left p-6 rounded-xl">
          <h2 className="text-xl md:text-2xl font-bold mb-3">
            SOLAR ENERGY PV PANELS AND BATTERY STORAGE SOLUTIONS
          </h2>
          <p className="text-sm md:text-base">
            Cut your electricity bills and reduce your carbon emissions by
            switching to renewable energy sources. At CDME, we specialise in
            solar panel and battery installations. Use the sun’s free source of
            energy to power your home or business and reduce your reliance on
            fossil fuels. With rising utility bills, there’s never been a better
            time to switch to solar.
          </p>
        </div>
      </div>
    </section>
  );
}