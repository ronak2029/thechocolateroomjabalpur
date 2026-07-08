"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Coffee, Heart, Sparkles, Instagram, ArrowRight } from "lucide-react";
import ReviewsSlider from "@/components/ui/ReviewsSlider";
import Map from "@/components/ui/Map";
import ContactForm from "@/components/ui/ContactForm";
import GalleryMasonry from "@/components/ui/GalleryMasonry";

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] },
  } as const;

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.1,
      },
    },
    viewport: { once: true },
  };

  const specialties = [
    {
      title: "Gourmet Hot Chocolates",
      desc: "Our hallmark melted Belgian chocolate served in a warming hug mug.",
      img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=600",
      link: "/menu?category=Signature Cocoa",
    },
    {
      title: "Specialty Espresso",
      desc: "Single-origin Arabica beans roasted and pulled by expert baristas.",
      img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600",
      link: "/menu?category=Coffee & Tea",
    },
    {
      title: "Artisanal Waffles",
      desc: "Golden Belgian waffles topped with fresh chocolate and gelato.",
      img: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600",
      link: "/menu?category=Waffles & Pancakes",
    },
    {
      title: "Signature Freakshakes",
      desc: "An indulgence loaded with brownies, fudge, and whipped cream.",
      img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600",
      link: "/menu?category=Thick Shakes",
    },
  ];

  const instagramPosts = [
    { id: 1, img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400", likes: "1.2k" },
    { id: 2, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=400", likes: "982" },
    { id: 3, img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400", likes: "1.4k" },
    { id: 4, img: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=400", likes: "2.1k" },
    { id: 5, img: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=400", likes: "870" },
    { id: 6, img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=400", likes: "1.5k" },
  ];

  return (
    <div className="relative w-full">
      {/* 1. Hero Section */}
      <section className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image Parallax */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1600"
            alt="The Chocolate Room Jabalpur Café Ambiance"
            fill
            priority
            className="object-cover scale-105 filter brightness-[0.35]"
          />
        </div>

        {/* Overlay Graphic Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-espresso/15 to-bg-custom z-1" />

        {/* Typography Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-cream flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center"
          >
            <span className="text-xs md:text-sm uppercase tracking-[0.4em] text-caramel font-semibold mb-4 block">
              Specialty Café & Bistro
            </span>
            <h1 className="font-serif text-4xl md:text-7xl lg:text-8xl tracking-tight leading-none mb-6">
              Every Cup Tells <br />
              <span className="italic text-caramel">A Story</span>
            </h1>
            <p className="font-sans text-sm md:text-lg text-cream/80 max-w-xl font-light tracking-wide leading-relaxed mb-10">
              Indulge in artisanal chocolate formulations, hand-pulled espresso beans, gourmet Belgian waffles, and a cozy luxury interior in Jabalpur.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto"
          >
            <Link
              href="/menu"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-caramel text-espresso hover:bg-cream hover:text-espresso font-semibold uppercase tracking-[0.2em] text-xs transition-all duration-500 shadow-lg"
            >
              View Our Menu
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-cream/50 bg-white/5 backdrop-blur-sm text-cream hover:bg-cream hover:text-espresso font-semibold uppercase tracking-[0.2em] text-xs transition-all duration-500"
            >
              Visit Us Today
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Featured Specialties */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <motion.div {...fadeInUp}>
            <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block">
              Curated Delights
            </span>
            <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-espresso dark:text-cream leading-tight">
              Our Signature Specialties
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/menu"
              className="flex items-center gap-2 group text-sm uppercase tracking-[0.15em] text-caramel hover:text-espresso dark:hover:text-cream transition-colors duration-300 focus:outline-none"
            >
              Explore Full Menu
              <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>

        {/* Card Grid list */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {specialties.map((spec, idx) => (
            <motion.div
              key={idx}
              variants={{
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="group flex flex-col rounded-2xl overflow-hidden bg-warm-white dark:bg-[#160e0a] border border-caramel/10 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={spec.img}
                  alt={spec.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl tracking-wide text-espresso dark:text-cream group-hover:text-caramel transition-colors mb-2">
                    {spec.title}
                  </h3>
                  <p className="text-xs text-espresso/70 dark:text-cream/70 font-light leading-relaxed">
                    {spec.desc}
                  </p>
                </div>
                <Link
                  href={spec.link}
                  className="text-[10px] uppercase tracking-[0.2em] font-semibold text-caramel hover:text-espresso dark:hover:text-cream flex items-center gap-1.5 focus:outline-none"
                >
                  Discover More <ArrowRight size={10} />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. About Section */}
      <section className="bg-warm-white dark:bg-[#160e0a] border-y border-caramel/10 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual Images Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative grid grid-cols-2 gap-4"
          >
            <div className="flex flex-col gap-4">
              <div className="relative rounded-2xl overflow-hidden h-72 shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=500"
                  alt="TCR Cafe Lounge Interior"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden h-44 shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=500"
                  alt="Pouring Belgian Hot Chocolate"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col gap-4 pt-8">
              <div className="relative rounded-2xl overflow-hidden h-44 shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=500"
                  alt="Espresso Cup Art"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden h-72 shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=500"
                  alt="Waffles Dessert Platter"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Editorial Content Right */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6 lg:pl-8"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold">
              The Art of Indulgence
            </span>
            <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-espresso dark:text-cream leading-tight">
              Unrivalled Atmosphere. <br />
              Premium Chocolates.
            </h2>
            <p className="text-sm text-espresso/80 dark:text-cream/80 font-light leading-relaxed">
              At The Chocolate Room Jabalpur, we create memories around chocolate. We source the finest Belgian chocolate to create velvety cocoas, and select top-tier Arabica beans for our coffees. 
            </p>
            <p className="text-sm text-espresso/80 dark:text-cream/80 font-light leading-relaxed">
              Whether you are meeting friends in our cozy seating options, studying over a warm espresso, or treating yourself to gourmet waffles, our space is designed for comfort, luxury, and premium flavors.
            </p>
            
            <div className="grid grid-cols-2 gap-8 my-4">
              <div className="flex flex-col gap-1">
                <span className="font-serif text-3xl md:text-4xl text-caramel font-semibold">100%</span>
                <span className="text-[10px] uppercase tracking-widest text-espresso/50 dark:text-cream/50">Belgian Chocolate</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-serif text-3xl md:text-4xl text-caramel font-semibold">20+</span>
                <span className="text-[10px] uppercase tracking-widest text-espresso/50 dark:text-cream/50">Hot Cocoa Varieties</span>
              </div>
            </div>

            <Link
              href="/about"
              className="self-start px-8 py-3 rounded-full border border-caramel text-espresso dark:text-cream hover:bg-caramel hover:text-espresso font-semibold uppercase tracking-[0.2em] text-[10px] transition-colors duration-500 mt-2"
            >
              Read Our Story
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 4. Signature Experience */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <motion.div {...fadeInUp}>
            <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block">
              What Sets Us Apart
            </span>
            <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-espresso dark:text-cream">
              The Signature Experience
            </h2>
            <p className="text-sm text-espresso/70 dark:text-cream/70 font-light mt-4 leading-relaxed">
              Every detail of your visit, from the selection of organic beans to our aesthetic interiors, is curated to offer comfort and luxury.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Sparkles size={24} className="stroke-[1.5]" />,
              title: "Luxurious Ingredients",
              desc: "Pure Belgian melted chocolates, fresh toppings, organic farm dairy, and premium espresso beans.",
            },
            {
              icon: <Coffee size={24} className="stroke-[1.5]" />,
              title: "Aesthetic Ambiance",
              desc: "Soft warm lighting, curated music, cozy seating configurations, and Instagram-worthy photo spots.",
            },
            {
              icon: <Heart size={24} className="stroke-[1.5]" />,
              title: "Hospitable Staff",
              desc: "Warm hospitality and expert barista suggestions to ensure your visit feels welcoming and personal.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="p-8 rounded-2xl border border-caramel/10 bg-warm-white/40 dark:bg-[#160e0a]/40 flex flex-col gap-4 text-center items-center shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-caramel/10 text-caramel flex items-center justify-center mb-2">
                {item.icon}
              </div>
              <h3 className="font-serif text-lg tracking-wide text-espresso dark:text-cream">
                {item.title}
              </h3>
              <p className="text-xs text-espresso/70 dark:text-cream/70 font-light leading-relaxed max-w-xs">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. Gallery Grid Section */}
      <section className="bg-warm-white dark:bg-[#160e0a] border-y border-caramel/10 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <motion.div {...fadeInUp}>
              <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block">
                Visual Journey
              </span>
              <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-espresso dark:text-cream">
                Our Gallery Showcase
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href="/gallery"
                className="flex items-center gap-2 group text-sm uppercase tracking-[0.15em] text-caramel hover:text-espresso dark:hover:text-cream transition-colors"
              >
                View Full Gallery
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Masonry layout of 6 items */}
          <GalleryMasonry limit={6} showFilters={false} />
        </div>
      </section>

      {/* 6. Customer Reviews Slider */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div {...fadeInUp}>
            <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block">
              Guest Testimonials
            </span>
            <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-espresso dark:text-cream">
              Loved by Locals
            </h2>
          </motion.div>
        </div>

        {/* Carousel Slider */}
        <ReviewsSlider />
      </section>

      {/* 7. Instagram Feed Preview */}
      <section className="bg-warm-white dark:bg-[#160e0a] border-y border-caramel/10 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.div {...fadeInUp}>
              <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block">
                Social Vibe
              </span>
              <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-espresso dark:text-cream">
                Follow Us On Instagram
              </h2>
              <a
                href="https://www.instagram.com/thechocolateroom_jabalpur/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-caramel hover:text-espresso dark:hover:text-cream font-medium mt-4 transition-colors"
              >
                <Instagram size={14} />
                @thechocolateroom_jabalpur
              </a>
            </motion.div>
          </div>

          {/* Feed Photo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramPosts.map((post) => (
              <a
                key={post.id}
                href="https://www.instagram.com/thechocolateroom_jabalpur/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative h-48 rounded-xl overflow-hidden border border-caramel/10 shadow-sm"
              >
                <Image
                  src={post.img}
                  alt="TCR Instagram Post"
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#120703]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-cream">
                  <Instagram size={20} className="text-caramel mb-2" />
                  <span className="text-xs tracking-wider font-semibold">{post.likes}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Booking & Contact enquiry Section */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Form Card Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block">
              Reservation & Query
            </span>
            <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-espresso dark:text-cream mb-6">
              Reserve A Table or <br />
              <span className="italic text-caramel">Make An Enquiry</span>
            </h2>
            <p className="text-sm text-espresso/70 dark:text-cream/70 font-light leading-relaxed mb-8 max-w-md">
              Planning a date, family dinner, or celebrating an occasion? Share your request and we will lock your spot.
            </p>

            <ContactForm isReservation={true} />
          </motion.div>

          {/* Location & Details Map Right */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-8 w-full"
          >
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-caramel font-bold mb-2 block">
                Local Presence
              </span>
              <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-espresso dark:text-cream mb-6">
                Where to Find Us
              </h2>
            </div>
            
            <Map />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
