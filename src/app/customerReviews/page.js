"use client";

import { useState, useEffect } from "react";

export default function CustomerReviews() {
  const reviews = [
    {
      name: "Derek Moore",
      text: "CDM&E were competitive, professional and I felt they were honest in their advice. During the sales process my numerous questions were patiently and fully answered.",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Troy Burton",
      text: "Excellent standard of work. Great communication with regard to pricing and timescales. Very tidy with no evidence of mess after job completion. Highly recommended!",
      img: "https://randomuser.me/api/portraits/men/44.jpg",
    },
    {
      name: "Emily Watson",
      text: "Fantastic service from start to finish. The installation was quick, clean, and very professional. Would definitely recommend!",
      img: "https://randomuser.me/api/portraits/women/45.jpg",
    },
  ];

  const [index, setIndex] = useState(0);

  // Auto-slide every 5 sec
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
        {/* Left side */}
        <div className="space-y-6 text-center md:text-left">
          <h2 className="text-4xl font-extrabold text-gray-900 leading-tight">
            SEE WHAT OUR <br /> CUSTOMERS ARE SAYING!
          </h2>
          <a
            href="/reviews"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-md transition"
          >
            READ MORE REVIEWS
          </a>
        </div>

        {/* Right side - slider */}
        <div className="relative bg-white p-6 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={reviews[index].img}
              alt={reviews[index].name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h4 className="font-semibold text-gray-900">
                {reviews[index].name}
              </h4>
              <div className="text-yellow-500 text-sm">
                {"★★★★★"} {/* 5 stars */}
              </div>
            </div>
          </div>
          <p className="text-gray-700 text-sm leading-relaxed mb-4">
            {reviews[index].text}
          </p>
          <div className="flex justify-between items-center">
            <a
              href="/reviews"
              className="text-sm font-semibold text-gray-900 hover:underline"
            >
              READ MORE
            </a>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
              alt="Google"
              className="w-6"
            />
          </div>

          {/* Manual Controls */}
          <div className="flex justify-center mt-6 gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-3 h-3 rounded-full ${
                  i === index ? "bg-red-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}