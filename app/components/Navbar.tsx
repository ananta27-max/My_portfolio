"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Work", link: "#work" },
  { name: "Experience", link: "#experience" },
  { name: "Skills", link: "#skills" },
  { name: "Testimonials", link: "#testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-white">
        
        {/* Logo */}
        <Link href="/" className="font-bold text-[1.7em] tracking-wide">
          Ananta | Verma
        </Link>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-10 text-sm text-gray-300">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.link}
              className="relative group"
            >
              {item.name}

              {/* Underline animation */}
              <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Contact Button */}
        <Link
          href="#contact"
          className="bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition duration-300"
        >
          Contact me
        </Link>
      </div>
    </header>
  );
}