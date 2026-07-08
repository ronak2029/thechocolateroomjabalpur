"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";


const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Gallery", href: "/gallery" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    const timer = setTimeout(() => {
      setMobileMenuOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "glass py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex flex-col focus:outline-none">
            <span className="font-serif text-lg md:text-xl tracking-[0.25em] uppercase text-espresso dark:text-cream font-bold leading-tight group-hover:text-caramel transition-colors duration-300">
              The Chocolate Room
            </span>
            <span className="text-[9px] uppercase tracking-[0.35em] text-caramel self-start leading-none mt-0.5">
              Jabalpur
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative py-1 text-sm uppercase tracking-[0.15em] text-espresso/80 dark:text-cream/80 hover:text-caramel dark:hover:text-caramel transition-colors duration-300 focus:outline-none"
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-caramel"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTAs and Toggle */}
          <div className="hidden lg:flex items-center gap-6">
            <Link
              href="/contact?reserve=true"
              className="px-6 py-2.5 rounded-full border border-caramel bg-espresso text-cream hover:bg-caramel hover:text-espresso text-xs uppercase tracking-[0.2em] font-medium transition-all duration-500 focus:outline-none focus:ring-1 focus:ring-caramel"
            >
              Reserve Table
            </Link>
          </div>

          {/* Mobile Menu Action Trigger */}
          <div className="flex items-center gap-4 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-espresso dark:text-cream hover:text-caramel transition-colors duration-300 focus:outline-none"
              aria-label="Open navigation menu"
            >
              <Menu size={24} className="stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#120703]/80 backdrop-blur-md lg:hidden"
          >
            {/* Drawer Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-4/5 max-w-sm bg-[#faf6f0] dark:bg-[#0f0906] p-8 shadow-2xl flex flex-col justify-between"
            >
              <div>
                {/* Header inside drawer */}
                <div className="flex items-center justify-between mb-12">
                  <div className="flex flex-col">
                    <span className="font-serif text-sm tracking-[0.2em] uppercase text-espresso dark:text-cream font-bold">
                      TCR Jabalpur
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-espresso dark:text-cream hover:text-caramel transition-colors duration-300 focus:outline-none"
                    aria-label="Close navigation menu"
                  >
                    <X size={24} className="stroke-[1.5]" />
                  </button>
                </div>

                {/* Vertical Navigation Links */}
                <nav className="flex flex-col gap-6">
                  {NAV_LINKS.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`text-lg uppercase tracking-[0.2em] transition-colors duration-300 py-1 ${
                          isActive
                            ? "text-caramel font-semibold"
                            : "text-espresso/70 dark:text-cream/70 hover:text-caramel"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom Reservation Action */}
              <div className="flex flex-col gap-4 mt-8">
                <Link
                  href="/contact?reserve=true"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-4 rounded-full bg-espresso text-cream dark:bg-cream dark:text-espresso hover:bg-caramel hover:text-espresso font-semibold uppercase tracking-[0.2em] text-xs transition-colors duration-300"
                >
                  Reserve Table
                </Link>
                <p className="text-[10px] text-center text-espresso/45 dark:text-cream/45 uppercase tracking-[0.15em]">
                  The Chocolate Room • Jabalpur
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
