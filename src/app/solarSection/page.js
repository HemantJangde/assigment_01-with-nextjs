'use client'
export default function SolarSection() {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Half Red Background */}
      <div className="absolute top-0 left-0 w-full h-1/4 bg-red-700" style={{backgroundColor: "rgb(179, 22, 24)"}}></div>

      {/* Roof Image in Red Half */}
      <div className="relative flex justify-center z-10">
        <img
          src="https://www.cd-me.com/wp-content/uploads/2025/03/solar-energy-image.webp"
          alt="Solar Energy Roof"
          className="w-full max-w-6xl rounded-xl shadow-lg"
        />
      </div>

      {/* Floating Solar + Battery Image */}
      <div className="flex justify-center -mt-30 relative z-20">
        <img
          src="https://www.cd-me.com/wp-content/uploads/2025/08/solar-and-battery.webp"
          alt="Duracell Solar and Battery"
          className="w-[550px] max-w-full "
        />
      </div>

      {/* Buttons */}
      <div className="mt-6 flex justify-center gap-4 relative z-30">
        <a
          href="/solar-quote/"
          className="px-6 py-3 bg-red-600 text-white font-semibold uppercase rounded-full shadow hover:bg-red-700 transition"
        >
          Get a Free Quote
        </a>
        <a
          href="/contact-us/"
          className="px-6 py-3 bg-gray-800 text-white font-semibold uppercase rounded-full shadow hover:bg-gray-900 transition"
        >
          Speak to Our Experts
        </a>
      </div>
    </section>
  );
}