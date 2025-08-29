

export default function StepsSection() {
  const steps = [
    {
      number: "01",
      title: "Fill Out A Simple Form",
      desc: "Complete a few simple questions using our online quote to view a list of solar PV and battery storage prices.",
      icon: "📞", // using emoji instead of external icons
    },
    {
      number: "02",
      title: "Pick Your Solar PV System",
      desc: "Choose from our recommended solar PV systems with all the key information to help you make the right decision.",
      icon: "🔋",
    },
    {
      number: "03",
      title: "Book A Free Survey",
      desc: "We’ll be in touch to discuss your fixed price quotation and email you a full design quotation.",
      icon: "🛠️",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 text-center">
      {/* Header */}
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
        GET YOUR PERSONALISED SOLUTION IN THREE SIMPLE STEPS
      </h2>

      {/* Steps with connectors */}
      <div className="relative flex flex-col md:flex-row items-center justify-between mt-12">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex-1 flex flex-col items-center text-center px-6 relative"
          >
            {/* Circle with icon */}
            <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-4 border-red-500 bg-white shadow-md">
              <span className="text-4xl">{step.icon}</span>

              {/* Number badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-10 flex items-center justify-center bg-gray-800 text-white text-sm font-bold rounded-full">
                {step.number}
              </div>
            </div>

            {/* Title + Desc */}
            <h4 className="mt-6 text-lg font-semibold text-gray-800">
              {step.title}
            </h4>
            <p className="text-gray-600 text-sm mt-2 max-w-xs">{step.desc}</p>

         
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-12 flex flex-wrap gap-4 justify-center">
        <a
          href="/solar-quote/"
          className="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition"
        >
          GET A FREE QUOTE
        </a>
        <a
          href="/contact-us/"
          className="px-6 py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-900 transition"
        >
          SPEAK TO OUR EXPERTS
        </a>
      </div>
    </section>
  );
}