'use client'
import  { useState } from "react";

const features = [
  {
    img: "https://www.cd-me.com/wp-content/uploads/2025/03/Solution_Driven.png",
    title: "Solution Driven",
    text: "Every customer is different, so we tailor each project to the individual and provide solutions to fit the needs."
  },
  {
    img: "https://www.cd-me.com/wp-content/uploads/2025/03/Exceptiona_-Customer_Service.png",
    title: "Exceptional Customer Service",
    text: "Our service goes beyond the installation date and includes help with any questions you may have."
  },
  {
    img: "https://www.cd-me.com/wp-content/uploads/2025/03/Family_Run_Business.png",
    title: "Family Run Business",
    text: "We are a family business and our staff are long term employees."
  },
  {
    img: "https://www.cd-me.com/wp-content/uploads/2025/03/The_Latest_Technology.png",
    title: "The Latest Technology",
    text: "We offer products that are innovative and current."
  }
];

export default function TeamDifferent() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % features.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + features.length) % features.length);

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Column */}
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            What Makes Our Team Different?
          </h2>

          <div className="flex gap-4 mb-6">
            <a
              href="/solar-quote/"
              className="px-6 py-3 rounded-full bg-gray-200 text-gray-800 font-semibold hover:bg-gray-300 transition"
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

          <img
            src="https://www.cd-me.com/wp-content/uploads/2025/04/What-Makes-Our-Team-Different.webp"
            alt="Our Team"
            className="rounded-lg  max-w-xs"
          />
        </div>

        {/* Right Column (Desktop Grid) */}
        <div className="hidden md:grid grid-cols-1 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-4 items-start bg-gray-50 p-4 rounded-lg shadow-sm">
              <img src={feature.img} alt={feature.title} className="w-16 h-16" />
              <div>
                <h5 className="font-bold text-lg">{feature.title}</h5>
                <p className="text-gray-600 text-sm">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Slider */}
        <div className="md:hidden relative">
          <div className="flex overflow-hidden">
            <div
              className="flex transition-transform duration-500"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {features.map((feature, index) => (
                <div key={index} className="min-w-full flex flex-col items-center bg-gray-50 p-6 rounded-lg shadow-md text-center">
                  <img src={feature.img} alt={feature.title} className="w-20 h-20 mb-4" />
                  <h5 className="font-bold text-lg">{feature.title}</h5>
                  <p className="text-gray-600 text-sm mt-2">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-gray-800 text-white px-3 py-1 rounded-full"
          >
            ‹
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-gray-800 text-white px-3 py-1 rounded-full"
          >
            ›
          </button>

          {/* Dots */}
          <div className="flex justify-center mt-4 space-x-2">
            {features.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full ${current === index ? "bg-red-600" : "bg-gray-300"}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}