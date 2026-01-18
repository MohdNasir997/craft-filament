"use client";

import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function JoinCollective() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-background-dark border border-primary/50 rounded-xl p-8 flex flex-col justify-between glow-cyan relative overflow-hidden"
    >
      <div className="absolute -top-10 -right-10 opacity-10">
        <MessageCircle className="size-[120px] text-primary" />
      </div>
      <div>
        <h3 className="text-2xl font-bold text-white mb-2">
          Join the Collective
        </h3>
        <p className="text-white/60 text-sm">
          Real-time troubleshooting, beta testing, and community-exclusive
          profiles on Discord.
        </p>
      </div>
      <div className="mt-8">
        <Button className="w-full bg-primary text-background-dark py-4 rounded-lg font-bold flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform">
          <MessageCircle className="size-5" />
          JOIN DISCORD
        </Button>
        <div className="flex justify-center mt-4 gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">
            1,402 Makers Online
          </span>
        </div>
      </div>
    </motion.div>
  );
}
