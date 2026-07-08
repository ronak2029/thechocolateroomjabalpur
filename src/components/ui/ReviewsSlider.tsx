"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { REVIEWS } from "@/data/reviews";
import Image from "next/image";

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: "spring", stiffness: 300, damping: 30 },
      opacity: { duration: 0.4 },
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 100 : -100,
    opacity: 0,
    transition: {
      x: { type: "spring", stiffness: 300, damping: 30 },
      opacity: { duration: 0.3 },
    },
  }),
};

export default function ReviewsSlider() {
  const [[page, direction], setPage] = useState([0, 0]);
  const activeIndex = Math.abs(page % REVIEWS.length);

  const paginate = useCallback((newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  }, [page]);

  // Auto-advance reviews
  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 7000);
    return () => clearInterval(timer);
  }, [paginate]);

  const activeReview = REVIEWS[activeIndex];

  return (
    <div className="relative w-full max-w-4xl mx-auto px-4 py-8 overflow-hidden">
      {/* Quote Icon Background */}
      <div className="absolute top-0 left-6 text-caramel/10 select-none pointer-events-none">
        <Quote size={120} className="fill-current" />
      </div>

      <div className="relative min-h-[300px] flex items-center justify-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={page}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full flex flex-col items-center text-center px-4 md:px-12"
          >
            {/* Star Rating */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => {
                const isFull = i < Math.floor(activeReview.rating);
                return (
                  <Star
                    key={i}
                    size={20}
                    className={`stroke-1 ${
                      isFull ? "fill-soft-gold text-soft-gold" : "text-caramel/20"
                    }`}
                  />
                );
              })}
              <span className="text-xs text-caramel ml-2 font-medium">
                {activeReview.rating.toFixed(1)}
              </span>
            </div>

            {/* Testimonial Quote */}
            <p className="font-serif text-lg md:text-2xl text-espresso/90 dark:text-cream/90 leading-relaxed mb-8 max-w-2xl font-light italic">
              &ldquo;{activeReview.text}&rdquo;
            </p>

            {/* Profile Avatar and Info */}
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-caramel/30">
                <Image
                  src={activeReview.avatar}
                  alt={activeReview.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="text-left">
                <h4 className="font-sans text-sm font-semibold tracking-wider text-espresso dark:text-cream uppercase">
                  {activeReview.name}
                </h4>
                <p className="text-xs text-caramel uppercase tracking-widest mt-0.5">
                  {activeReview.role}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Nav Buttons */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          onClick={() => paginate(-1)}
          className="w-10 h-10 rounded-full border border-caramel/20 flex items-center justify-center hover:border-caramel hover:text-caramel text-espresso dark:text-cream transition-colors duration-300 focus:outline-none"
          aria-label="Previous Review"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="flex gap-2">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                const diff = idx - activeIndex;
                if (diff !== 0) {
                  paginate(diff);
                }
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex ? "w-6 bg-caramel" : "w-2 bg-caramel/30"
              }`}
              aria-label={`Go to review ${idx + 1}`}
            />
          ))}
        </div>
        <button
          onClick={() => paginate(1)}
          className="w-10 h-10 rounded-full border border-caramel/20 flex items-center justify-center hover:border-caramel hover:text-caramel text-espresso dark:text-cream transition-colors duration-300 focus:outline-none"
          aria-label="Next Review"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
