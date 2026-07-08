"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

interface ContactFormProps {
  isReservation?: boolean;
}

export default function ContactForm({ isReservation = false }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "2",
    date: "",
    time: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.trim())) {
      tempErrors.phone = "Enter a valid phone number (10-12 digits)";
    }
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email.trim())) {
      tempErrors.email = "Enter a valid email address";
    }

    if (isReservation) {
      if (!formData.date) tempErrors.date = "Select a date";
      if (!formData.time) tempErrors.time = "Select a time";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setStatus("idle");

    // Fetch credentials from env
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    // Template parameters for EmailJS
    const templateParams = {
      from_name: formData.name,
      reply_to: formData.email,
      phone_number: formData.phone,
      booking_details: isReservation 
        ? `Reservation Request - Guests: ${formData.guests}, Date: ${formData.date}, Time: ${formData.time}`
        : "General Cafe Enquiry",
      message: formData.message,
    };

    if (!serviceId || !templateId || !publicKey) {
      // Offline / Developer Local Demo Simulation Mode
      console.warn("EmailJS credentials missing. Simulating successful form submission.");
      setTimeout(() => {
        setLoading(false);
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          guests: "2",
          date: "",
          time: "",
          message: "",
        });
      }, 1500);
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      setLoading(false);
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        guests: "2",
        date: "",
        time: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setLoading(false);
      setStatus("error");
    }
  };

  return (
    <div className="w-full relative glass-card p-6 md:p-10 rounded-2xl shadow-xl overflow-hidden">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="text-[#25D366] mb-6"
            >
              <CheckCircle2 size={72} className="stroke-[1.5]" />
            </motion.div>
            <h3 className="font-serif text-2xl md:text-3xl text-espresso dark:text-cream mb-4 font-bold">
              Enquiry Received!
            </h3>
            <p className="text-sm text-espresso/70 dark:text-cream/70 max-w-sm leading-relaxed mb-8">
              {isReservation
                ? "Your reservation request has been logged. We will contact you via Phone/WhatsApp to confirm your table shortly."
                : "Thank you for reaching out to The Chocolate Room Jabalpur. Our staff will respond to your inquiry via email or call soon."}
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="px-6 py-2.5 rounded-full bg-caramel text-espresso font-sans text-xs uppercase tracking-[0.2em] font-semibold hover:bg-caramel/80 transition-colors"
            >
              Submit Another Response
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs uppercase tracking-[0.15em] text-espresso/70 dark:text-cream/70 font-semibold">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="E.g., Arjun Mishra"
                  suppressHydrationWarning={true}
                  className={`w-full px-4 py-3 rounded-lg border bg-cream/40 dark:bg-[#0f0906]/40 text-espresso dark:text-cream focus:outline-none focus:ring-1 focus:ring-caramel ${
                    errors.name ? "border-red-500" : "border-caramel/25"
                  }`}
                />
                {errors.name && (
                  <span className="text-[10px] text-red-500 flex items-center gap-1">
                    <AlertCircle size={10} /> {errors.name}
                  </span>
                )}
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-xs uppercase tracking-[0.15em] text-espresso/70 dark:text-cream/70 font-semibold">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="E.g., +91 91234 56789"
                  suppressHydrationWarning={true}
                  className={`w-full px-4 py-3 rounded-lg border bg-cream/40 dark:bg-[#0f0906]/40 text-espresso dark:text-cream focus:outline-none focus:ring-1 focus:ring-caramel ${
                    errors.phone ? "border-red-500" : "border-caramel/25"
                  }`}
                />
                {errors.phone && (
                  <span className="text-[10px] text-red-500 flex items-center gap-1">
                    <AlertCircle size={10} /> {errors.phone}
                  </span>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs uppercase tracking-[0.15em] text-espresso/70 dark:text-cream/70 font-semibold">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="E.g., arjun@example.com"
                suppressHydrationWarning={true}
                className={`w-full px-4 py-3 rounded-lg border bg-cream/40 dark:bg-[#0f0906]/40 text-espresso dark:text-cream focus:outline-none focus:ring-1 focus:ring-caramel ${
                  errors.email ? "border-red-500" : "border-caramel/25"
                }`}
              />
              {errors.email && (
                <span className="text-[10px] text-red-500 flex items-center gap-1">
                  <AlertCircle size={10} /> {errors.email}
                </span>
              )}
            </div>

            {/* Reservation-specific fields */}
            {isReservation && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Guests */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="guests" className="text-xs uppercase tracking-[0.15em] text-espresso/70 dark:text-cream/70 font-semibold">
                    Number of Guests
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    suppressHydrationWarning={true}
                    className="w-full px-4 py-3 rounded-lg border border-caramel/25 bg-cream/40 dark:bg-[#0f0906]/40 text-espresso dark:text-cream focus:outline-none focus:ring-1 focus:ring-caramel"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                      <option key={num} value={num} className="bg-cream dark:bg-[#0f0906]">
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="date" className="text-xs uppercase tracking-[0.15em] text-espresso/70 dark:text-cream/70 font-semibold">
                    Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    suppressHydrationWarning={true}
                    className={`w-full px-4 py-3 rounded-lg border bg-cream/40 dark:bg-[#0f0906]/40 text-espresso dark:text-cream focus:outline-none focus:ring-1 focus:ring-caramel ${
                      errors.date ? "border-red-500" : "border-caramel/25"
                    }`}
                  />
                  {errors.date && (
                    <span className="text-[10px] text-red-500 flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.date}
                    </span>
                  )}
                </div>

                {/* Time */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="time" className="text-xs uppercase tracking-[0.15em] text-espresso/70 dark:text-cream/70 font-semibold">
                    Time
                  </label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    suppressHydrationWarning={true}
                    className={`w-full px-4 py-3 rounded-lg border bg-cream/40 dark:bg-[#0f0906]/40 text-espresso dark:text-cream focus:outline-none focus:ring-1 focus:ring-caramel ${
                      errors.time ? "border-red-500" : "border-caramel/25"
                    }`}
                  />
                  {errors.time && (
                    <span className="text-[10px] text-red-500 flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.time}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-xs uppercase tracking-[0.15em] text-espresso/70 dark:text-cream/70 font-semibold">
                Message / Custom Request
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                placeholder={
                  isReservation
                    ? "E.g., Prefers window table, celebrating anniversary, chocolate allergy info..."
                    : "Write your enquiry or questions here..."
                }
                suppressHydrationWarning={true}
                className="w-full px-4 py-3 rounded-lg border border-caramel/25 bg-cream/40 dark:bg-[#0f0906]/40 text-espresso dark:text-cream focus:outline-none focus:ring-1 focus:ring-caramel resize-none"
              />
            </div>

            {/* Error banner */}
            {status === "error" && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-xs flex items-center gap-2">
                <AlertCircle size={16} />
                <span>Failed to send your request. Please check your network or try contacting us directly via WhatsApp.</span>
              </div>
            )}

            {/* Submit Action Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full flex items-center justify-center gap-2 py-4 rounded-full bg-espresso text-cream hover:bg-caramel hover:text-espresso font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-500 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-current"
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
                  Processing...
                </>
              ) : (
                <>
                  <Send size={14} />
                  {isReservation ? "Confirm Reservation Request" : "Send Message"}
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
