"use client";

import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Stethoscope,
  ChevronDown,
  Phone,
  Calendar,
} from "lucide-react";

const navLinks = [
  { name: "Inicio", href: "#" },
  { name: "Servicios", href: "#servicios" },
  { name: "Nosotros", href: "#nosotros" },
  { name: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass shadow-lg shadow-slate-900/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0d9488] to-[#22c55e] rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity" />
              <div className="relative bg-gradient-to-br from-[#0d9488] to-[#14b8a6] p-2.5 rounded-xl">
                <Stethoscope className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-[#0f172a] tracking-tight">
                ClínicaPro
              </span>
              <span className="text-xs text-[#64748b] font-medium -mt-0.5 hidden sm:block">
                Gestión Integral
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative px-4 py-2 text-[#475569] font-medium text-[15px] rounded-lg hover:text-[#0d9488] hover:bg-[#f0fdfa] transition-all duration-200 group"
              >
                {link.name}
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-[#0d9488] to-[#22c55e] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+34900000000"
              className="flex items-center gap-2 text-[#475569] hover:text-[#0d9488] transition-colors font-medium text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>900 000 000</span>
            </a>
            <button className="group relative inline-flex items-center gap-2 px-6 py-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#0d9488] to-[#14b8a6] text-white font-semibold text-sm shadow-lg shadow-[#0d9488]/25 hover:shadow-xl hover:shadow-[#0d9488]/30 transition-all duration-300 hover:-translate-y-0.5">
              <Calendar className="w-4 h-4" />
              <span>Agendar Cita</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#14b8a6] to-[#22c55e] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 flex items-center gap-2">
                <Calendar className="w-4 h-4 absolute -left-6 opacity-0" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative p-2 text-[#475569] hover:text-[#0d9488] transition-colors"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <Menu
                className={`w-6 h-6 absolute transition-all duration-300 ${
                  isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
                }`}
              />
              <X
                className={`w-6 h-6 absolute transition-all duration-300 ${
                  isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
                }`}
              />
            </div>
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-100 p-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-3 text-[#475569] font-medium rounded-xl hover:bg-[#f0fdfa] hover:text-[#0d9488] transition-all"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 mt-3 border-t border-slate-100">
              <a
                href="tel:+34900000000"
                className="flex items-center gap-3 px-4 py-3 text-[#475569] font-medium rounded-xl hover:bg-[#f0fdfa] hover:text-[#0d9488] transition-all"
              >
                <Phone className="w-5 h-5" />
                <span>900 000 000</span>
              </a>
              <button className="w-full mt-2 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0d9488] to-[#14b8a6] text-white font-semibold shadow-lg shadow-[#0d9488]/25">
                <Calendar className="w-5 h-5" />
                <span>Agendar Cita</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
