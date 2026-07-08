"use client";

import React from "react";
import { motion } from "framer-motion";
import GalleryMasonry from "@/components/ui/GalleryMasonry";

export default function GalleryPage() {
  return (
    <div className="py-16 md:py-24 max-w-7xl mx-auto px-6">
      {/* Intro Banner Section */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block animate-pulse">
            Visual Experience
          </span>
          <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-espresso dark:text-cream mb-4">
            A Feast for the Eyes
          </h1>
          <p className="text-sm text-espresso/70 dark:text-cream/70 font-light max-w-xl mx-auto leading-relaxed">
            Take a visual walk through our gourmet dessert preparation, rich coffee pours, and warm, comfortable seating ambiance. Click any card to expand.
          </p>
        </motion.div>
      </div>

      {/* Filterable Masonry Grid */}
      <GalleryMasonry showFilters={true} />
    </div>
  );
}
