"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 py-16 md:py-32 grid lg:grid-cols-2 gap-12 items-center">
      <div className="flex flex-col space-y-8 z-10 text-center lg:text-left">
        <div className="flex justify-center lg:justify-start">
          <div className="flex items-center gap-2 px-3 py-1 bg-surface-dark border border-border-dark rounded-full">
            <span className="size-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
              Every Micron Matters
            </span>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.9] tracking-tighter uppercase">
            Precision <br />
            <span className="text-primary drop-shadow-[0_0_15px_rgba(13,242,242,0.3)]">
              Re-Engineered.
            </span>
          </h1>
          <p className="max-w-md mx-auto lg:mx-0 text-base sm:text-lg text-white/60 leading-relaxed font-light">
            Industrial-grade filament for high-performance applications. Diameter consistency checked every millimeter for flawless extrusion.
          </p>
        </motion.div>
        <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
          <Button className="group relative flex items-center justify-center px-8 py-4 bg-primary text-background-dark font-black uppercase tracking-wider rounded-lg neon-glow transition-all hover:scale-105">
            Shop Collection
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </div>
      <div className="relative flex justify-center items-center">
        <div className="absolute inset-0 bg-primary/10 blur-[150px] rounded-full opacity-50"></div>
        <motion.div
          className="relative z-0 group cursor-pointer"
          whileHover={{ rotate: 12 }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute inset-0 border-[2px] border-dashed border-primary/30 rounded-full animate-[spin_30s_linear_infinite] group-hover:animate-[spin_10s_linear_infinite]"></div>
          <div className="relative w-[280px] sm:w-[400px] lg:w-[480px] aspect-square bg-gradient-to-br from-surface-dark to-background-dark rounded-full p-2 border border-border-dark overflow-hidden neon-glow transform transition-transform duration-700 hover:rotate-12">
            <div
              className="w-full h-full bg-center bg-no-repeat bg-cover rounded-full mix-blend-screen opacity-80"
              style={{
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBwH_7ymNG5kN8RPOI1X0HUwdB1SaLxzoPI_9VnajKwi26thSugugtTn6lW7FB7WEJXFNnykht7jPNbKfqRKGcUSwB80KGNcR-5Y4uDV0WIaPR5KXqCW_AJqiwC1bfBBz5S5C3jwdejRycxpbMcl6l1WBN2amtfG1mCkYv6aYYHBtAe0Tl6bQBvmIUpLaT_jRMgiesq2ErsCfIfyn6eybHHzYyxKDUGqxqqCVxngxREeQutKA7smMCMxopcA8Rdz3fJX--cpFj5wio')"
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent"></div>
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center pointer-events-none">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary/50">
                3D Printing Active
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
