"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-yellow-500/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <a
          href="#"
          className="text-xl md:text-2xl font-bold text-yellow-400"
        >
          Saladi Adinarayana
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-gray-300 hover:text-yellow-400 transition">
            About
          </a>

          <a href="#expertise" className="text-gray-300 hover:text-yellow-400 transition">
            Expertise
          </a>

          <a href="#contact" className="text-gray-300 hover:text-yellow-400 transition">
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-yellow-400"
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black/95 border-t border-yellow-500/20">
          <a
            href="#about"
            onClick={() => setOpen(false)}
            className="block px-6 py-4 text-gray-300 hover:text-yellow-400"
          >
            About
          </a>

          <a
            href="#expertise"
            onClick={() => setOpen(false)}
            className="block px-6 py-4 text-gray-300 hover:text-yellow-400"
          >
            Expertise
          </a>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="block px-6 py-4 text-gray-300 hover:text-yellow-400"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}