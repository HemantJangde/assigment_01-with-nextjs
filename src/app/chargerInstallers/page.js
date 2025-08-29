"use client";


const ChargerInstallers = () => {
  return (
    <>

      <section className="flex flex-col md:flex-row items-center justify-center text-center md:text-left gap-8 py-12 px-6 m-20 bg-white">
      
      {/* Left Column */}
      <div className="flex-1 flex flex-col py-20 items-center md:items-start">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          EV Charger Installers
        </h2>
        <p className="text-gray-700 mb-6 leading-relaxed max-w-lg">
          Charge your electric vehicle the easy way with a home charger. 
          Our team is on hand to fit the latest smart chargers to suit your 
          car or van.
          <br /><br />
          Enjoy the convenience and save money when you take advantage of 
          off-peak electricity. Our team can install what you need quickly.
        </p>

        {/* Button */}
        <a
          href="/contact-us/"
          className="bg-red-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-red-700 transition"
        >
          Speak to our Experts
        </a>
      </div>

      {/* Right Column */}
      <div className="flex-1 flex justify-center">
        <img
          src="https://www.cd-me.com/wp-content/uploads/2025/03/ev_charger.png"
          alt="EV Charger"
          className="max-w-md w-full h-auto"
        />
      </div>
    </section>
    </>
  )
}

export default ChargerInstallers