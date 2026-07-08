"use client";

import React, { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee } from "lucide-react";
import { CATEGORIES, MENU_ITEMS, MenuItem } from "@/data/menu";

function MenuContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "Signature Cocoa";

  const setActiveCategory = (category: string) => {
    router.push(`?category=${encodeURIComponent(category)}`, { scroll: false });
  };

  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category.toLowerCase() === activeCategory.toLowerCase()
  );

  // Group filtered items by subcategory
  const subcategoryGroups = React.useMemo(() => {
    const groups: { [key: string]: MenuItem[] } = {};
    filteredItems.forEach((item) => {
      const sub = item.subcategory || "Other";
      if (!groups[sub]) {
        groups[sub] = [];
      }
      groups[sub].push(item);
    });
    return groups;
  }, [filteredItems]);

  return (
    <div className="w-full">
      {/* Category Tabs */}
      <div className="w-full mb-16 overflow-x-auto no-scrollbar scroll-smooth">
        <div className="flex md:flex-wrap md:justify-center items-center gap-3 px-4 pb-4 min-w-max md:min-w-0 max-w-5xl mx-auto">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory.toLowerCase() === category.toLowerCase();
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-6 py-2.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-medium transition-all duration-300 focus:outline-none cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "text-espresso dark:text-espresso"
                    : "text-espresso/60 dark:text-cream/60 hover:text-caramel"
                }`}
              >
                <span className="relative z-10">{category}</span>
                {isActive && (
                  <motion.span
                    layoutId="menuActiveIndicator"
                    className="absolute inset-0 bg-caramel rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Cards List */}
      <div className="max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-16"
          >
            {Object.entries(subcategoryGroups).map(([subcat, items]) => (
              <div key={subcat} className="flex flex-col gap-8">
                {subcat !== "Other" && subcat !== "" && (
                  <div className="flex items-center gap-4">
                    <h2 className="text-xl md:text-2xl font-serif text-espresso dark:text-cream tracking-wide shrink-0">
                      {subcat}
                    </h2>
                    <div className="h-px bg-caramel/20 flex-grow" />
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row gap-6 p-6 rounded-2xl border border-caramel/10 bg-warm-white dark:bg-[#160e0a] hover:shadow-lg transition-all duration-300 group"
                    >
                      {/* Photo Box */}
                      <div className="relative w-full sm:w-40 h-40 shrink-0 overflow-hidden rounded-xl border border-caramel/10">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 160px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        
                        {/* Visual Label highlights */}
                        {item.isChefSpecial && (
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[8px] tracking-wider uppercase bg-[#120703] text-caramel font-semibold">
                            Chef Special
                          </span>
                        )}
                        {item.isPopular && !item.isChefSpecial && (
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[8px] tracking-wider uppercase bg-caramel text-espresso font-semibold">
                            Popular
                          </span>
                        )}
                      </div>

                      {/* Text Info */}
                      <div className="flex flex-col justify-between flex-grow gap-4">
                        <div className="flex flex-col gap-2">
                          <div className="flex items-baseline justify-between gap-4">
                            <h3 className="font-serif text-xl tracking-wide text-espresso dark:text-cream leading-tight">
                              {item.name}
                            </h3>
                            <span className="font-sans text-lg font-bold text-caramel whitespace-nowrap">
                              ₹{item.price}
                            </span>
                          </div>
                          <p className="text-xs text-espresso/70 dark:text-cream/70 font-light leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-espresso/45 dark:text-cream/45">
                          <Coffee size={12} className="text-caramel" />
                          <span>Freshly Prepared</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}


export default function MenuPage() {
  return (
    <div className="py-16 md:py-24 max-w-7xl mx-auto px-6">
      {/* Title block */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
        <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block animate-pulse">
          Premium Digital Menu
        </span>
        <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-espresso dark:text-cream mb-4">
          Indulge in Our Flavors
        </h1>
        <p className="text-sm text-espresso/70 dark:text-cream/70 font-light max-w-xl mx-auto leading-relaxed">
          Explore our range of premium Belgian cocoas, specialty espresso pulls, fresh sweet waffles, and thick freakshakes made fresh.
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
              Loading Gourmet Menu...
            </p>
          </div>
        }
      >
        <MenuContent />
      </Suspense>
    </div>
  );
}
