"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import Image from "next/image";

type CategoryFilter = "All" | "Coffee" | "Desserts" | "Interior" | "Food";

interface GalleryMasonryProps {
  limit?: number;
  showFilters?: boolean;
}

export default function GalleryMasonry({ limit, showFilters = true }: GalleryMasonryProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter items
  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeFilter === "All" || item.tag === activeFilter
  );

  // Apply limit if specified (e.g. for homepage preview)
  const itemsToDisplay = limit ? filteredItems.slice(0, limit) : filteredItems;

  // Lightbox pagination
  const handlePrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? itemsToDisplay.length - 1 : lightboxIndex - 1);
  }, [lightboxIndex, itemsToDisplay]);

  const handleNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === itemsToDisplay.length - 1 ? 0 : lightboxIndex + 1);
  }, [lightboxIndex, itemsToDisplay]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, handlePrev, handleNext]);

  // Lock scroll when lightbox is active
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [lightboxIndex]);

  const filters: CategoryFilter[] = ["All", "Coffee", "Desserts", "Interior", "Food"];

  return (
    <div className="w-full">
      {/* Category Tabs */}
      {showFilters && (
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12 md:mb-16">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => {
                  setActiveFilter(filter);
                  setLightboxIndex(null);
                }}
                className={`relative px-6 py-2 rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 focus:outline-none ${
                  isActive
                    ? "text-espresso dark:text-espresso"
                    : "text-espresso/60 dark:text-cream/60 hover:text-caramel"
                }`}
              >
                <span className="relative z-10">{filter}</span>
                {isActive && (
                  <motion.span
                    layoutId="galleryFilterActive"
                    className="absolute inset-0 bg-caramel rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Grid Layout */}
      <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        <AnimatePresence mode="popLayout">
          {itemsToDisplay.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="break-inside-avoid relative group overflow-hidden rounded-xl border border-caramel/10 bg-warm-white/30 dark:bg-[#160e0a]/30 cursor-pointer"
                onClick={() => setLightboxIndex(index)}
              >
                {/* Photo container */}
                <div className="relative overflow-hidden w-full h-auto aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Subtle Dark Layer Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-chocolate/90 via-dark-chocolate/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

                  {/* Card Actions overlay */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-cream/90 text-espresso flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-[-10px] group-hover:translate-y-0">
                    <Maximize2 size={16} />
                  </div>

                  {/* Hover content details */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 text-cream">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-caramel font-semibold">
                      {item.tag}
                    </span>
                    <h4 className="font-serif text-lg tracking-wide mt-1">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#120703]/95 flex items-center justify-center p-4 md:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close trigger */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-cream/70 hover:text-white p-2 focus:outline-none"
              aria-label="Close Lightbox"
            >
              <X size={28} />
            </button>

            {/* Left arrow trigger */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-cream/70 hover:text-white p-3 rounded-full border border-cream/10 hover:bg-white/5 transition-colors focus:outline-none"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Main Picture Center */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-4xl max-h-[80vh] aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={itemsToDisplay[lightboxIndex].image}
                alt={itemsToDisplay[lightboxIndex].title}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
              {/* Image Description Card bottom */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-chocolate/90 via-dark-chocolate/40 to-transparent p-6 text-cream text-center">
                <span className="text-[10px] uppercase tracking-[0.2em] text-caramel font-semibold">
                  {itemsToDisplay[lightboxIndex].tag}
                </span>
                <h3 className="font-serif text-xl tracking-wide mt-1">
                  {itemsToDisplay[lightboxIndex].title}
                </h3>
              </div>
            </motion.div>

            {/* Right arrow trigger */}
            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-cream/70 hover:text-white p-3 rounded-full border border-cream/10 hover:bg-white/5 transition-colors focus:outline-none"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>

            {/* Index Counter top */}
            <div className="absolute top-6 left-6 text-cream/60 text-sm font-light tracking-widest">
              {lightboxIndex + 1} / {itemsToDisplay.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
