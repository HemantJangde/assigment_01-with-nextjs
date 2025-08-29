
export default function QuoteSection() {
  return (
    <section className="flex justify-center items-center py-12">
      <div
        className="relative w-full max-w-5xl rounded-[150px] text-center px-6 py-12"
        style={{
          background:
            "linear-gradient(135deg, #e63946, #7f0000)", // red gradient
        }}
      >
        {/* Wavy pattern using CSS mask */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 10% 20%, rgba(255,255,255,0.1) 2px, transparent 0)",
            backgroundSize: "40px 40px",
            opacity: "0.2",
          }}
        ></div>

        <div className="relative z-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
            READY TO GET A FIXED PRICE QUOTE?
          </h2>
          <p className="text-sm md:text-base text-white/90 mb-6">
            Getting a quote takes less than 60 seconds
          </p>

          <a
            href="/solar-quote/"
            className="inline-block bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-full text-sm md:text-base font-semibold transition"
          >
            GET A PRICE QUOTE
          </a>
        </div>
      </div>
    </section>
  );
}