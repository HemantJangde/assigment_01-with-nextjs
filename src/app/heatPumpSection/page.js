   

    export default function HeatPumpSection() {
    return (
        <section className="bg-white py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Text */}
            <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 uppercase leading-snug mb-6">
                Renewable Energy <br /> Heat Pump Specialists
            </h2>
            <p className="text-gray-600 mb-4">
                CDME installs the latest air source heat pumps, helping you switch
                to an energy-efficient and eco-friendly heating system.
            </p>
            <p className="text-gray-600 mb-6">
                Whether you’re looking to lower energy bills or reduce your carbon
                footprint, our team delivers tailored solutions for your home or
                business. Upgrade to a modern heating system that’s both
                cost-effective and sustainable.
            </p>
            <a
                href="/contact-us/"
                className="inline-block bg-gray-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition"
            >
                Speak to Our Experts
            </a>
            </div>

            {/* Right Side - Image with Gradient Background */}
            <div className="relative flex justify-center">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-red-100 to-pink-100 blur-2xl"></div>
            <img
                src="https://www.cd-me.com/wp-content/uploads/2025/03/Renewable-Energy-Heat-Pump-Specialists-copy.webp"
                alt="Heat Pump"
                className="relative z-10 max-w-full rounded-2xl "
            />
            </div>
        </div>
        </section>
    );
    }