"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { VisualDoc } from "@/data/reviews";

interface VisualDocCarouselProps {
  visualDocs: VisualDoc[];
}

export default function VisualDocCarousel({ visualDocs }: VisualDocCarouselProps) {
  const handlePrevious = () => {
    // Carousel navigation logic for future implementation
  };

  const handleNext = () => {
    // Carousel navigation logic for future implementation
  };

  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
          Visual Documentation
        </h3>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePrevious}
            className="p-2 border border-white/10 hover:border-primary/50 text-slate-400 hover:text-primary transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            className="p-2 border border-white/10 hover:border-primary/50 text-slate-400 hover:text-primary transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
        {visualDocs.map((doc, index) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="min-w-[280px] aspect-[4/3] rounded-lg overflow-hidden border border-white/10 group cursor-pointer relative"
          >
            <Image
              src={doc.image}
              alt={`Field report ${doc.reportNumber}`}
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              sizes="280px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
              <span className="text-[10px] font-mono text-primary uppercase">
                Report {doc.reportNumber}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
