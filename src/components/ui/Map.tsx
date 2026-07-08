"use client";

import React from "react";
import { MapPin, Navigation } from "lucide-react";

export default function Map() {
  // Safe Google Maps Embed URL for "The Chocolate Room Jabalpur"
  // Address: Near Madan Mahal, Wright Town, Jabalpur
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.5595971354655!2d79.9087138!3d23.1862685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3981b1e2a5ad177f%3A0xc5ec3f00b770d0da!2sTHE%20CHOCOLATE%20ROOM%2C%20JABALPUR!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin";
  const directionsUrl = "https://maps.app.goo.gl/79wkDzBESo8ffVyJ9"; // Official Google Maps link for Jabalpur TCR

  return (
    <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden border border-caramel/10 shadow-lg">
      <iframe
        title="The Chocolate Room Jabalpur Location Map"
        src={mapEmbedUrl}
        width="100%"
        height="100%"
        style={{ border: 0, filter: "grayscale(0.2) contrast(1.1)" }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full"
      />
      
      {/* Absolute overlay details for directions */}
      <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-80 bg-warm-white/95 dark:bg-[#160e0a]/95 backdrop-blur-md p-6 rounded-xl border border-caramel/20 shadow-xl flex flex-col gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-caramel font-semibold flex items-center gap-1.5 mb-1.5">
            <MapPin size={12} className="stroke-[2]" />
            Find Us At
          </span>
          <h4 className="font-serif text-lg tracking-wide text-espresso dark:text-cream leading-snug">
            Wright Town, Jabalpur
          </h4>
          <p className="text-xs text-espresso/70 dark:text-cream/70 font-light mt-2 leading-relaxed">
            Near Madan Mahal, Jabalpur, Madhya Pradesh 482002
          </p>
        </div>
        
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-espresso text-cream hover:bg-caramel hover:text-espresso font-sans text-xs uppercase tracking-[0.15em] font-medium transition-all duration-300 shadow-sm"
        >
          <Navigation size={14} />
          Get Directions
        </a>
      </div>
    </div>
  );
}
