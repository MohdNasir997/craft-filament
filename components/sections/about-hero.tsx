"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { heroData } from "@/data/about";

export default function AboutHero() {
  return (
    <section className="relative h-[70vh] w-full flex items-center overflow-hidden border-b border-white/10">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/assets/pla_filament.png"
          alt="Precision engineered PLA filament spools"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Hero Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(10,20,20,0.95)] via-[rgba(10,20,20,0.7)] to-[rgba(10,20,20,0.4)]" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative px-6 md:px-20 w-full max-w-[1440px] mx-auto"
      >
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-px w-12 bg-primary" />
            <span className="text-primary font-mono text-sm tracking-widest uppercase">
              {heroData.badge}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold leading-[0.9] tracking-tighter mb-8 uppercase italic"
          >
            {heroData.title}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/60 text-lg md:text-xl font-normal leading-relaxed max-w-xl font-mono"
          >
            {heroData.description}
          </motion.p>
        </div>
      </motion.div>

      {/* Location Data */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="absolute bottom-10 right-10 flex flex-col items-end"
      >
        <span className="hidden sm:inline text-[10px] font-mono text-white/30 uppercase tracking-[0.3em] mb-2">
          Location Data
        </span>
        <span className="hidden sm:inline text-xs font-mono text-primary uppercase">
          {heroData.location}
        </span>
      </motion.div>
    </section>
  );
}
