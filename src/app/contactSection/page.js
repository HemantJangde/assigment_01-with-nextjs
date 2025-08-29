export default function ContactSection() {
  return (
    <section className="bg-gray-10 py-12 px-6 flex justify-center">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-center lg:text-left">
        
        {/* Contact Info */}
        <div className="flex flex-col items-center lg:items-start">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Get in Touch!</h2>

          {/* Address */}
          <div className="flex items-center space-x-4 mb-6">
            <img
              src="https://www.cd-me.com/wp-content/uploads/2025/03/location.png"
              alt="location logo"
              className="w-12 h-12"
            />
            <div className="text-left">
              <h4 className="font-semibold text-lg">Address</h4>
              <p className="text-gray-700">
                Unit 19, Centenary Business Centre, Hammond Close, Nuneaton, CV11 6RY
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center space-x-4 mb-6">
            <img
              src="https://www.cd-me.com/wp-content/uploads/2025/03/phone.png"
              alt="phone logo"
              className="w-12 h-12"
            />
            <div className="text-left">
              <h4 className="font-semibold text-lg">Phone</h4>
              <p className="text-gray-700">
                <a href="tel:01455241839" className="hover:underline">
                  01455 241839
                </a>
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center space-x-4 mb-6">
            <img
              src="https://www.cd-me.com/wp-content/uploads/2025/03/email.png"
              alt="email logo"
              className="w-12 h-12"
            />
            <div className="text-left">
              <h4 className="font-semibold text-lg">Email</h4>
              <p className="text-gray-700">
                <a href="mailto:sales@cd-me.com" className="hover:underline">
                  sales@cd-me.com
                </a>
              </p>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="flex items-center space-x-4">
            <img
              src="https://www.cd-me.com/wp-content/uploads/2025/03/hours.png"
              alt="hours logo"
              className="w-12 h-12"
            />
            <div className="text-left">
              <h4 className="font-semibold text-lg">Opening Hours</h4>
              <p className="text-gray-700">
                Mon to Fri: <br /> 8:00 AM – 4:30 PM
              </p>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="flex justify-center">
          <iframe
            title="CD Mechanical & Electrical Map"
            width="100%"
            height="400"
            loading="lazy"
            style={{ border: 0 }}
            allowFullScreen
            className="rounded-xl shadow-lg"
            src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBAM2o7PiQqwk15LC1XRH2e_KJ-jUa7KYk&zoom=11&q=CD+Mechanical+%26+Electrical+(Midlands)+Ltd,+Unit+19,+Centenary+Business+Centre,+Hammond+Close,+Nuneaton,+Warwickshire"
          ></iframe>
        </div>
      </div>
    </section>
  );
}