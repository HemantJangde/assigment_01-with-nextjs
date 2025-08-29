"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow">
      {/* Top Contact Bar */}
      <div className="flex flex-col md:flex-row">
        {/* Left Side - Address */}
        <div className="flex items-center bg-gray-800 text-gray-200 px-4 py-2 flex-1 text-center md:text-left">
          <span className="text-sm">
            Unit 19, Centenary Business Centre, Hammond Close, Nuneaton
          </span>
        </div>

        {/* Right Side - Phone & Email */}
        <div className="flex items-center justify-center md:justify-end bg-red-600 text-white px-4 py-2 flex-1">
          <a
            href="tel:01455249038"
            className="text-sm mr-4 hover:text-gray-200 transition"
          >
            01455 249038
          </a>
          <a
            href="mailto:sales@cd-me.com"
            className="text-sm hover:text-gray-200 transition"
          >
            sales@cd-me.com
          </a>
        </div>
      </div>

      {/* Logo + Navigation + CTA */}
      <div className="bg-white py-2 px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Image
            src="/navimg.webp"  // 👈 image inside public/
            width={180}
            height={50}
            className="custom-logo"
            alt="CD MECHANICAL & ELECTRICAL"
          
          />
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="text-black hover:text-red-600">Why Us?</a>
            <a href="#" className="text-black hover:text-red-600">Solar PV</a>
            <a href="#" className="text-black hover:text-red-600">Battery Storage</a>
            <a href="#" className="text-black hover:text-red-600">EV Chargers</a>
            <a href="#" className="text-black hover:text-red-600">ASHP</a>
            <a href="#" className="text-black hover:text-red-600">Electrical</a>
            <a href="#" className="text-black hover:text-red-600">Heating</a>
            <a href="#" className="text-black hover:text-red-600">Commercial</a>
            <a href="#" className="text-black hover:text-red-600">Contact Us</a>
          </nav>

          {/* CTA Button (desktop) */}
          <a
            href="#"
            className="hidden md:inline-block bg-black text-white px-4 py-2 rounded-full hover:bg-gray-900 transition"
          >
            GET A QUOTE
          </a>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-black"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="flex flex-col mt-4 space-y-3 md:hidden">
            <a href="#" className="text-black hover:text-red-600">Why Us?</a>
            <a href="#" className="text-black hover:text-red-600">Solar PV</a>
            <a href="#" className="text-black hover:text-red-600">Battery Storage</a>
            <a href="#" className="text-black hover:text-red-600">EV Chargers</a>
            <a href="#" className="text-black hover:text-red-600">ASHP</a>
            <a href="#" className="text-black hover:text-red-600">Electrical</a>
            <a href="#" className="text-black hover:text-red-600">Heating</a>
            <a href="#" className="text-black hover:text-red-600">Commercial</a>
            <a href="#" className="text-black hover:text-red-600">Contact Us</a>
            <a
              href="#"
              className="bg-black text-white px-4 py-2 rounded-full text-center hover:bg-gray-900 transition"
            >
              GET A QUOTE
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
