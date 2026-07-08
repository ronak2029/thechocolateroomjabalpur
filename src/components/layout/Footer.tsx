"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream border-t border-caramel/15 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <div>
              <span className="font-serif text-xl tracking-[0.25em] uppercase text-cream font-bold leading-tight">
                The Chocolate Room
              </span>
              <p className="text-[10px] uppercase tracking-[0.35em] text-caramel mt-1">
                Jabalpur Branch
              </p>
            </div>
            <p className="text-sm text-cream/70 leading-relaxed font-light max-w-sm">
              Discover a sanctuary of premium melted Belgian chocolate, specialty espresso beverages, fresh savory snacks, and sweet dessert experiences.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://www.instagram.com/thechocolateroom_jabalpur/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-caramel/20 flex items-center justify-center hover:border-caramel hover:text-caramel transition-all duration-300"
                aria-label="Instagram Profile"
              >
                <Instagram size={18} className="stroke-[1.5]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-serif text-lg tracking-[0.1em] text-caramel uppercase font-medium">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { name: "Home", href: "/" },
                { name: "Our Menu", href: "/menu" },
                { name: "Gallery", href: "/gallery" },
                { name: "About Us", href: "/about" },
                { name: "Contact & Enquiry", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/70 hover:text-caramel transition-colors duration-300 font-light"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Operating Hours */}
          <div className="flex flex-col gap-6">
            <h3 className="font-serif text-lg tracking-[0.1em] text-caramel uppercase font-medium">
              Opening Hours
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-cream/70 font-light">
              <li className="flex justify-between border-b border-cream/5 pb-1">
                <span>Monday - Friday</span>
                <span className="text-caramel">11:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-cream/5 pb-1">
                <span>Saturday - Sunday</span>
                <span className="text-caramel">11:00 AM - 11:30 PM</span>
              </li>
              <li className="flex flex-col mt-2 text-xs text-cream/50 italic">
                * Timings may vary on public holidays.
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-6">
            <h3 className="font-serif text-lg tracking-[0.1em] text-caramel uppercase font-medium">
              Visit Us
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3 text-sm text-cream/70 font-light">
                <MapPin size={18} className="text-caramel shrink-0 stroke-[1.5]" />
                <span>Wright Town, Near Madan Mahal, Jabalpur, Madhya Pradesh 482002</span>
              </li>
              <li className="flex gap-3 text-sm text-cream/70 font-light items-center">
                <Phone size={18} className="text-caramel shrink-0 stroke-[1.5]" />
                <a href="tel:+917000494432" className="hover:text-caramel transition-colors">
                  +91 70004 94432
                </a>
              </li>
              <li className="flex gap-3 text-sm text-cream/70 font-light items-center">
                <Mail size={18} className="text-caramel shrink-0 stroke-[1.5]" />
                <a href="mailto:jabalpur@thechocolateroomindia.com" className="hover:text-caramel transition-colors">
                  jabalpur@tcrindia.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-cream/10 my-12" />

        {/* Footer bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-cream/50 font-light">
          <p>© {currentYear} The Chocolate Room Jabalpur. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-caramel transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-caramel transition-colors">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
