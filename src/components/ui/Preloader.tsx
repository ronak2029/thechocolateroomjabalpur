"use client";
 
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
 
export default function Preloader() {
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    // Lock scroll during loading
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "unset";
    }, 1000);
 
    return () => {
      document.body.style.overflow = "unset";
      clearTimeout(timer);
    };
  }, []);
 
  const containerVariants = {
    exit: {
      y: "-100vh",
      transition: {
        ease: [0.76, 0, 0.24, 1],
        duration: 0.6,
        delay: 0.1,
      },
    },
  } as const;
 
  const textVariants = {
    initial: { y: 80, opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: {
        ease: "easeOut",
        duration: 0.4,
      },
    },
  } as const;
 
  const lineVariants = {
    initial: { width: "0%" },
    animate: {
      width: "100%",
      transition: {
        ease: "easeInOut",
        duration: 0.6,
        delay: 0.2,
      },
    },
  } as const;
 
  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#120703] text-white"
        >
          <div className="relative flex flex-col items-center max-w-md px-6 text-center">
            {/* Elegant Cocoa Bean or Steaming Cup SVG */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mb-6 text-caramel"
            >
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-pulse"
              >
                <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                <path d="M6 2v2" />
                <path d="M10 2v2" />
                <path d="M14 2v2" />
              </svg>
            </motion.div>
 
            {/* Brand Title */}
            <div className="overflow-hidden mb-2">
              <motion.h1
                variants={textVariants}
                initial="initial"
                animate="animate"
                className="font-serif text-3xl tracking-[0.2em] uppercase text-cream md:text-4xl"
              >
                The Chocolate Room
              </motion.h1>
            </div>
 
            {/* Location Tag */}
            <div className="overflow-hidden mb-6">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 0.7 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="text-xs uppercase tracking-[0.3em] text-caramel"
              >
                Jabalpur
              </motion.p>
            </div>
 
            {/* Loading line */}
            <div className="h-[1px] w-48 bg-white/10 overflow-hidden relative">
              <motion.div
                variants={lineVariants}
                initial="initial"
                animate="animate"
                className="h-full bg-caramel absolute left-0 top-0"
              />
            </div>
 
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.5, duration: 0.3 }}
              className="text-[10px] uppercase tracking-[0.2em] text-cream/70 mt-4"
            >
              Crafting Chocolate Experiences
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
