"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & Social */}
        <div>
          <a href="/">
            <img
              src="https://www.cd-me.com/wp-content/uploads/2025/04/Hi-Res_CD_ME_Abbrev-copy.webp"
              alt="CD Mechanical and Electrical"
              className="w-40 mb-4 rounded-xl shadow-md" // 🔴 Rounded logo
            />
          </a>
          <div className="flex space-x-4">
            <a
              href="https://www.facebook.com/CDMEmidlands/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 w-10 h-10 flex items-center justify-center rounded-full"
            >
              <i className="fab fa-facebook-f text-white text-lg"></i>
            </a>
            <a
              href="https://www.instagram.com/cdmechanicalandelectrical/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pink-500 hover:bg-pink-600 w-10 h-10 flex items-center justify-center rounded-full"
            >
              <i className="fab fa-instagram text-white text-lg"></i>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <a href="/solar-pv/" className="hover:underline">
                Solar PV
              </a>
            </li>
            <li>
              <a href="/battery-storage/" className="hover:underline">
                Battery Storage
              </a>
            </li>
            <li>
              <a href="/ev-chargers/" className="hover:underline">
                EV Chargers
              </a>
            </li>
          </ul>
        </div>

        {/* Information */}
        <div>
          <h4 className="font-semibold text-lg mb-3">Information</h4>
          <ul className="space-y-2">
            <li>
              <a
                href="/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="/terms-conditions/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Terms and Conditions
              </a>
            </li>
            <li>
              <a href="/sitemap/" className="hover:underline">
                Sitemap
              </a>
            </li>
          </ul>
        </div>

        {/* Payments & Contact */}
        <div>
          <h4 className="font-semibold text-lg mb-3">We Accept</h4>
          <img
            src="https://www.cd-me.com/wp-content/uploads/2025/03/py_card.png"
            alt="Payment Methods"
            className="w-32 mb-4 rounded-md"
          />
          <a
            href="https://buy.stripe.com/eVacNia070t962c9AA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow" // 🔴 Red button
          >
            Make a Payment
          </a>

          <h4 className="font-semibold text-lg mt-6">Schedule a Call</h4>
          <p>
            <a href="tel:01455241839" className="hover:underline">
              01455 241839
            </a>
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
        <p>
          © CD Mechanical And Electrical. All rights reserved. | Powered By{" "}
          <a
            href="https://webuildtrades.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            We Build Trades
          </a>{" "}
          2025
        </p>
      </div>
    </footer>
  );
}