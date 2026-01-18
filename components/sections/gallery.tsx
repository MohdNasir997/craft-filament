"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { galleryItems } from "@/data/gallery";

export default function CommunityGallery() {
  return (
    <section className="py-20 md:py-24 overflow-hidden border-y border-white/5" id="community">
      <div className="px-6 mb-12 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter">
            Print <span className="text-primary">Farm Gallery</span>
          </h2>
          <p className="text-white/40 text-sm mt-2">
            Latest community uploads from across the globe
          </p>
        </div>
        <div className="text-[10px] font-mono text-primary animate-pulse">LIVE_STREAMING</div>
      </div>
      <div className="marquee-container relative flex overflow-hidden">
        <motion.div
          className="marquee-content flex gap-4 md:gap-6"
          animate={{
            x: [0, -3000],
            transition: {
              x: {
                repeat: Infinity,
                duration: 40,
                ease: "linear"
              }
            }
          }}
        >
          {[...galleryItems, ...galleryItems].map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="w-[260px] md:w-[300px] h-[350px] md:h-[400px] bg-surface-dark border border-border-dark relative group overflow-hidden"
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={300}
                height={400}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-dark to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-bold text-primary">
                  {item.username}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
