"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Coffee } from "lucide-react";

export default function AboutPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" },
  } as const;

  const timeline = [
    {
      year: "2007",
      title: "Establishment in India",
      desc: "The Chocolate Room introduces a new standard of chocolate café culture to Indian food lovers, specializing in premium melted chocolate and savory bistros.",
    },
    {
      year: "2015",
      title: "Expanding Footprints",
      desc: "Growing into a nation-wide brand with dozens of locations, TCR refines its signature recipes for hot chocolate and artisan waffles.",
    },
    {
      year: "2020",
      title: "Jabalpur Launch",
      desc: "Bringing world-class chocolate culture to Jabalpur. We opened our doors in Wright Town, offering a cozy sanctuary for families and student groups.",
    },
    {
      year: "2024",
      title: "Sustainable Sourcing",
      desc: "Partnering with organic Indian coffee estates to source single-origin Arabica beans, complementing our Belgian cocoa selections.",
    },
  ];

  return (
    <div className="w-full">
      {/* 1. Page Header */}
      <section className="relative py-24 md:py-32 bg-warm-white dark:bg-[#160e0a] border-b border-caramel/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block animate-pulse">
              Our Legacy
            </span>
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-espresso dark:text-cream mb-6">
              Crafting Joy Since 2007
            </h1>
            <p className="text-base text-espresso/70 dark:text-cream/70 font-light leading-relaxed max-w-2xl mx-auto">
              Our passion is simple: creating a luxurious sanctuary where friends and families can bond over the finest chocolates, artisanal coffee, and fresh savory food.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Story Grid */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Story Image left */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[450px] md:h-[550px] rounded-2xl overflow-hidden border border-caramel/15 shadow-xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800"
              alt="Artisanal Espresso Preparation"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-chocolate/80 via-transparent to-transparent p-8 flex flex-col justify-end text-cream">
              <span className="text-xs uppercase tracking-[0.2em] text-caramel font-semibold">
                Pure Craftsmanship
              </span>
              <h3 className="font-serif text-2xl tracking-wide mt-2">
                Roasting & Blending Excellence
              </h3>
            </div>
          </motion.div>

          {/* Story Text right */}
          <div className="flex flex-col gap-6">
            <motion.div {...fadeInUp}>
              <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold">
                Our Story
              </span>
              <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-espresso dark:text-cream mt-2 leading-tight">
                Bringing Cocoa Culture to Jabalpur
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-sm text-espresso/80 dark:text-cream/80 font-light leading-relaxed"
            >
              The Chocolate Room Jabalpur was built on a dream to establish a premium gathering place that did not compromise on taste. We felt Jabalpur deserved a space equivalent to luxury boutique hotel cafes—where the lighting is perfect, the seating is comfortable, and every bite of chocolate is rich.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-sm text-espresso/80 dark:text-cream/80 font-light leading-relaxed"
            >
              Over the years, we have grown into a community hub. Students celebrate graduation over freakshakes, couples enjoy dates over hazelnut hot chocolate, and freelancers find a quiet corner to focus. Every detail is curated for your comfort.
            </motion.p>

            {/* Core Values List */}
            <div className="flex flex-col gap-4 mt-4">
              {[
                {
                  icon: <ShieldCheck className="text-caramel size-5" />,
                  title: "Premium Quality Above All",
                  desc: "We never cut corners. We use real imported Belgian chocolate bases and single-origin coffee beans.",
                },
                {
                  icon: <Coffee className="text-caramel size-5" />,
                  title: "Aesthetic Cosy Spaces",
                  desc: "Our interior layouts prioritize spacious seating, soft acoustics, and warm hospitality.",
                },
              ].map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="flex gap-4 items-start p-4 rounded-xl border border-caramel/10 bg-warm-white/50 dark:bg-[#160e0a]/50"
                >
                  <div className="p-2 rounded-lg bg-caramel/10">{value.icon}</div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-espresso dark:text-cream uppercase tracking-wide">
                      {value.title}
                    </h4>
                    <p className="text-xs text-espresso/70 dark:text-cream/70 font-light mt-1">
                      {value.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Purpose (Vision & Mission) */}
      <section className="bg-warm-white dark:bg-[#160e0a] border-y border-caramel/10 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4 p-8 rounded-2xl border border-caramel/10 bg-bg-custom"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-caramel font-bold">
              Our Mission
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-espresso dark:text-cream tracking-wide">
              Creating Chocolate Moments
            </h3>
            <p className="text-sm text-espresso/70 dark:text-cream/70 font-light leading-relaxed">
              To consistently serve high-quality beverages, waffles, and snacks using premium ingredients, presented beautifully within an inspiring, warm, and hospitable café environment that treats every guest like family.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-4 p-8 rounded-2xl border border-caramel/10 bg-bg-custom"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-caramel font-bold">
              Our Vision
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-espresso dark:text-cream tracking-wide">
              Jabalpur&apos;s Sanctuary of Taste
            </h3>
            <p className="text-sm text-espresso/70 dark:text-cream/70 font-light leading-relaxed">
              To be the definitive premium lifestyle café brand in Central India, setting benchmarks for chocolate formulation, espresso brewing excellence, hospitable bistro service, and contemporary interior aesthetics.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4. Interactive Timeline */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <motion.div {...fadeInUp}>
            <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block">
              Timeline Progress
            </span>
            <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-espresso dark:text-cream">
              Our Growth Journey
            </h2>
            <p className="text-sm text-espresso/70 dark:text-cream/70 font-light mt-4">
              A chronological look at how the brand expanded its reach and refined its offerings.
            </p>
          </motion.div>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-caramel/20 max-w-3xl mx-auto pl-8 md:pl-12 flex flex-col gap-12">
          {timeline.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Year dot trigger left */}
              <div className="absolute left-[-41px] md:left-[-57px] top-1.5 w-6 h-6 rounded-full bg-caramel border-[4px] border-bg-custom flex items-center justify-center shadow-sm" />
              
              <div>
                <span className="font-sans font-bold text-lg text-caramel tracking-wide">
                  {step.year}
                </span>
                <h4 className="font-serif text-xl tracking-wide text-espresso dark:text-cream mt-1 mb-2">
                  {step.title}
                </h4>
                <p className="text-xs text-espresso/70 dark:text-cream/70 font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
