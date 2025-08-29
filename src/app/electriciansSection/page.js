"use client";


export default function ElectriciansSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
        
        {/* Left side image */}
        <div className="flex justify-center">
          <img
            src="https://www.cd-me.com/wp-content/uploads/2025/03/electricians.png"
            alt="electricians"
            className="w-full max-w-sm rounded-2xl "
          />
        </div>

        {/* Right side content */}
        <div className="space-y-6 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
            Experienced and Reliable Electricians
          </h2>

          <p className="text-gray-700 text-lg">
            Stop searching for a team of friendly electricians you can trust. 
            Our electricians are accredited, trained and reliable. 
            Our quotes are fixed and fair, and we always respond quickly to your call.
          </p>

          <p className="text-gray-700 text-lg">
            Trust us to deliver if you want a professional electrician for your 
            home or business in Nuneaton, Bedworth, Hinckley, Coventry or 
            the surrounding areas.
          </p>

          <a
            href="/contact-us/"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-md transition"
          >
            Speak to our experts
          </a>
        </div>
      </div>
    </section>
  );
}