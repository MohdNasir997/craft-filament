"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { makerOfTheMonth } from "@/data/community";
import { Button } from "@/components/ui/button";

export default function MakerOfTheMonth() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative group overflow-hidden rounded-xl border border-white/10 bg-white/5"
    >
      <div className="absolute inset-0">
        <Image
          src={makerOfTheMonth.image}
          alt="Vector Industrial Maker of the Month"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/80 to-transparent" />
      <div className="relative p-10 h-full flex flex-col justify-center">
        <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
          Maker of the Month
        </span>
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
          {makerOfTheMonth.name}
        </h1>
        <p className="text-white/70 max-w-md mb-8">
          {makerOfTheMonth.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button className="bg-primary text-background-dark px-6 py-3 rounded-lg font-bold hover:bg-primary/90 transition-all uppercase text-xs sm:text-sm tracking-widest">
            View Portfolio
          </Button>
          <Button
            variant="outline"
            className="border border-white/20 text-white px-6 py-3 rounded-lg font-bold hover:bg-white/5 transition-all uppercase text-sm tracking-widest"
          >
            Read Interview
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
