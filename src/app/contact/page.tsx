"use client";

import React, { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";
import Map from "@/components/ui/Map";

function ContactPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isReservation = searchParams.get("reserve") === "true";

  const setIsReservation = (val: boolean) => {
    router.push(`?reserve=${val}`, { scroll: false });
  };

  const contactCards = [
    {
      icon: <Phone size={20} className="text-caramel" />,
      title: "Call Us",
      info: "+91 70004 94432",
      link: "tel:+917000494432",
      action: "Call now",
    },
    {
      icon: <Mail size={20} className="text-caramel" />,
      title: "Email Us",
      info: "jabalpur@tcrindia.com",
      link: "mailto:jabalpur@thechocolateroomindia.com",
      action: "Write mail",
    },
    {
      icon: <MessageSquare size={20} className="text-caramel" />,
      title: "WhatsApp Chat",
      info: "+91 70004 94432",
      link: "https://wa.me/917000494432?text=Hello%20The%20Chocolate%20Room%20Jabalpur,%20I'd%20like%20to%20reserve%20a%20table%25",
      action: "Chat now",
    },
    {
      icon: <Clock size={20} className="text-caramel" />,
      title: "Opening Hours",
      info: "11:00 AM - 11:00 PM",
      link: null,
      action: "Everyday",
    },
  ];

  return (
    <div className="w-full">
      {/* Cards list grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {contactCards.map((card, idx) => {
          const CardContent = (
            <div className="flex flex-col gap-3 p-6 rounded-2xl border border-caramel/10 bg-warm-white dark:bg-[#160e0a] hover:border-caramel/40 transition-all duration-300 shadow-sm h-full justify-between">
              <div className="flex flex-col gap-3">
                <div className="w-10 h-10 rounded-lg bg-caramel/10 flex items-center justify-center">
                  {card.icon}
                </div>
                <h3 className="font-serif text-lg tracking-wide text-espresso dark:text-cream">
                  {card.title}
                </h3>
                <p className="text-sm text-espresso/80 dark:text-cream/80 font-light truncate">
                  {card.info}
                </p>
              </div>
              {card.link ? (
                <span className="text-[10px] uppercase tracking-widest text-caramel font-semibold mt-3 block">
                  {card.action} &rarr;
                </span>
              ) : (
                <span className="text-[10px] uppercase tracking-widest text-espresso/45 dark:text-cream/45 mt-3 block">
                  {card.action}
                </span>
              )}
            </div>
          );

          return card.link ? (
            <a
              key={idx}
              href={card.link}
              target={card.link.startsWith("http") ? "_blank" : undefined}
              rel={card.link.startsWith("http") ? "noopener noreferrer" : undefined}
              className="focus:outline-none"
            >
              {CardContent}
            </a>
          ) : (
            <div key={idx}>{CardContent}</div>
          );
        })}
      </div>

      {/* Main split grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Contact Form Left side */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-wrap gap-2 mb-2 bg-warm-white dark:bg-[#160e0a] p-1.5 rounded-full border border-caramel/15 self-start">
            <button
              onClick={() => setIsReservation(false)}
              className={`px-6 py-2 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 focus:outline-none ${
                !isReservation
                  ? "bg-caramel text-espresso shadow"
                  : "text-espresso/60 dark:text-cream/60 hover:text-caramel"
              }`}
            >
              General Enquiry
            </button>
            <button
              onClick={() => setIsReservation(true)}
              className={`px-6 py-2 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 focus:outline-none ${
                isReservation
                  ? "bg-caramel text-espresso shadow"
                  : "text-espresso/60 dark:text-cream/60 hover:text-caramel"
              }`}
            >
              Book Table
            </button>
          </div>
          
          <ContactForm isReservation={isReservation} />
        </div>

        {/* Info detail + Map Right side */}
        <div className="lg:col-span-5 flex flex-col gap-8 w-full">
          <div className="flex flex-col gap-6 p-6 rounded-2xl border border-caramel/10 bg-warm-white dark:bg-[#160e0a]">
            <h3 className="font-serif text-xl tracking-wide text-espresso dark:text-cream">
              Visit The Chocolate Room
            </h3>
            
            <div className="flex gap-3 text-sm text-espresso/80 dark:text-cream/80 font-light items-start">
              <MapPin size={18} className="text-caramel shrink-0 mt-0.5 stroke-[1.5]" />
              <span>Wright Town, Near Madan Mahal Railway Station, Jabalpur, Madhya Pradesh 482002</span>
            </div>
            <p className="text-xs text-espresso/60 dark:text-cream/60 font-light leading-relaxed">
              We are located in the heart of Jabalpur. Parking is available. High speed wifi and comfortable seating zones make it ideal for quick meetings and remote study sessions.
            </p>
          </div>

          <Map />
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="py-16 md:py-24 max-w-7xl mx-auto px-6">
      {/* Intro Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block animate-pulse">
          Connect With Us
        </span>
        <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-espresso dark:text-cream mb-4">
          We&apos;d Love to Hear from You
        </h1>
        <p className="text-sm text-espresso/70 dark:text-cream/70 font-light max-w-xl mx-auto leading-relaxed">
          Book a table for a special gathering, order a custom cake, or send us your feedback. We are here to serve.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center min-h-[300px]">
            <svg
              className="animate-spin h-8 w-8 text-caramel mb-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <p className="text-xs uppercase tracking-widest text-caramel">
              Loading Contact Workspace...
            </p>
          </div>
        }
      >
        <ContactPageContent />
      </Suspense>
    </div>
  );
}
