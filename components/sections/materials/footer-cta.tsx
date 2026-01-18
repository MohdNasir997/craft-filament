"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export default function MaterialsFooterCTA() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mt-16 bg-gradient-to-r from-primary/10 to-transparent border border-primary/20 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
    >
      <div className="text-center md:text-left">
        <h4 className="text-white text-xl font-bold">
          Custom Material Profiles
        </h4>
        <p className="text-white/60 text-sm mt-1">
          Need specific parameters for your enterprise machine? We provide custom slicer profiles.
        </p>
      </div>
      <Button className="whitespace-nowrap bg-primary text-background-dark px-8 py-3 rounded-lg font-bold hover:scale-105 transition-transform active:scale-95">
        REQUEST PROFILE
      </Button>
    </motion.section>
  );
}
