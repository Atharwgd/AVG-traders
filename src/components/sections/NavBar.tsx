"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

// Hrefs are root-relative ("/#about") so they also work from sub-pages
// like /certificates, where a bare "#about" would resolve to nothing.
const links = [
  { label: "About", href: "/#about" },
  { label: "Products", href: "/#products" },
  { label: "Track Record", href: "/#track-record" },
  { label: "Certificates", href: "/certificates" },
  { label: "Process", href: "/#process" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];

export default function NavBar({ solid = false }: { solid?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Pages without a dark hero (e.g. /certificates) need the light bar from
  // the start, otherwise cream nav text sits invisibly on a cream page.
  const onLight = solid || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        onLight
          ? "bg-cream/95 backdrop-blur-md shadow-sm border-b border-sand/50"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20 lg:h-24">
        {/* Logo */}
        <Link href="/" aria-label="AVG Traders — home" className="relative block h-16 lg:h-20 w-auto">
          {/* Full-colour on cream (scrolled); dark variant over the hero photo */}
          <Image
            src="/logo-header-light.svg"
            alt="AVG Traders"
            width={220}
            height={107}
            priority
            className={`h-16 lg:h-20 w-auto transition-opacity duration-300 ${onLight ? "opacity-100" : "opacity-0"}`}
          />
          <Image
            src="/logo-header-dark.svg"
            alt=""
            aria-hidden="true"
            width={220}
            height={107}
            className={`absolute inset-0 h-16 lg:h-20 w-auto transition-opacity duration-300 ${onLight ? "opacity-0" : "opacity-100"}`}
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-5 xl:gap-7">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`font-poppins text-sm font-medium tracking-wide relative group transition-colors duration-300 ${
                  onLight ? "text-soil/80 hover:text-soil" : "text-cream/80 hover:text-cream"
                }`}
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-terracotta group-hover:w-full transition-all duration-300" />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:block">
          <Link
            href="/#contact"
            className="px-5 py-2.5 bg-terracotta text-cream text-sm font-poppins font-semibold rounded-full hover:bg-maroon transition-colors duration-300"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`lg:hidden flex flex-col gap-1.5 p-2 transition-colors ${
            onLight ? "text-soil" : "text-cream"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block w-5 h-px bg-current transition-all duration-300 origin-center ${
              menuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-current transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-current transition-all duration-300 origin-center ${
              menuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-cream border-b border-sand"
          >
            <ul className="px-6 py-6 flex flex-col gap-5">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-poppins text-base font-medium text-soil hover:text-terracotta transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#contact"
                  className="inline-block px-5 py-2.5 bg-terracotta text-cream text-sm font-poppins font-semibold rounded-full"
                  onClick={() => setMenuOpen(false)}
                >
                  Get a Quote
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
