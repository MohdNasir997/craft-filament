"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { communityPrints } from "@/data/community";

export default function PrintShowcase() {
  return (
    <section className="mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div className="border-l-4 border-primary pl-6">
          <h2 className="text-white text-4xl font-bold leading-tight tracking-tight uppercase">
            Print Showcase
          </h2>
          <p className="text-white/60 text-lg font-normal mt-2">
            Global fleet output. High-res results from the community.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 text-xs font-bold text-primary border border-primary/30 rounded-full hover:bg-primary/10 transition-colors">
            LATEST
          </button>
          <button className="px-4 py-2 text-xs font-bold text-white/50 hover:text-white transition-colors">
            TRENDING
          </button>
          <button className="px-4 py-2 text-xs font-bold text-white/50 hover:text-white transition-colors">
            TUTORIALS
          </button>
        </div>
      </div>

      <div className="masonry-grid gap-6">
        {communityPrints.map((print, index) => (
          <motion.article
            key={print.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="break-inside-avoid mb-6 group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300"
          >
            <div className="relative aspect-video bg-white/5">
              <Image
                src={print.image}
                alt={print.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="p-4 bg-background-dark/90 border-t border-white/10">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-bold text-sm text-white">{print.title}</h4>
                <div className="flex gap-1 items-center">
                  <Heart className="size-4 text-primary fill-primary" />
                  <span className="text-[10px] font-bold text-white">
                    {print.likes}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-0.5 bg-primary/10 border border-primary/30 text-primary text-[10px] font-bold uppercase tracking-widest">
                  {print.tags.material}
                </span>
                {print.tags.specs && (
                  <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-white/60 text-[10px] font-bold uppercase tracking-widest">
                    {print.tags.specs}
                  </span>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
