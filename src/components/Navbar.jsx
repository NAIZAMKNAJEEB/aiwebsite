"use client";

import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ["Platform", "Solutions", "Services", "Resources", "Contact Us"];

  return (
    <header className="bg-white shadow rounded-full fixed top-6 left-1/2 transform -translate-x-1/2 z-30 w-[85%] max-w-7xl min-w-[320px]">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <img
            src="/images/logo1.png"
            alt="Logo"
            className="h-auto w-auto max-h-16 max-w-[160px] object-contain"
          />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex flex-row space-x-6 items-center">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="block py-2 md:py-0 text-lg md:text-xl text-gray-700 hover:text-blue-600 focus:text-blue-600 transition"
            >
              {item}
            </a>
          ))}
          <a
            href="/login"
            className="block py-5 md:py-1 px-6 rounded-full bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 focus:bg-blue-700 transition"
          >
            Log In
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <nav
        className={`flex-col space-y-2 fixed top-20 left-0 w-full bg-white shadow-lg z-40 md:hidden transition-all duration-300 ${
          menuOpen ? "flex" : "hidden"
        }`}
      >
        {navItems.map((item) => (
          <a
            key={item}
            href="#"
            className="block py-2 px-6 text-gray-700 hover:text-blue-600 focus:text-blue-600 transition"
            onClick={() => setMenuOpen(false)}
          >
            {item}
          </a>
        ))}
        <a
          href="/login"
          className="block py-2 px-6 rounded-full bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 focus:bg-blue-700 transition"
          onClick={() => setMenuOpen(false)}
        >
          Log In
        </a>
      </nav>
    </header>
  );
}
