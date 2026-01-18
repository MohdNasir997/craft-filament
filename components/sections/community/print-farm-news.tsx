"use client";

import { motion } from "motion/react";
import { farmStats } from "@/data/community";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function PrintFarmNews() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-24 border-t border-white/10 pt-16"
    >
      <div className="bg-white/5 rounded-2xl p-8 md:p-12 border border-white/10 relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-4 italic tracking-tighter text-white">
              PRINT FARM NEWS
            </h3>
            <p className="text-white/60 mb-6">
              Weekly insights into industrial batch production, maintenance logs,
              and material science breakthroughs. Directly from our test lab.
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter engineering email..."
                className="bg-background-dark border border-white/20 rounded-lg px-4 py-3 flex-1 focus:border-primary text-sm text-white placeholder:text-white/40"
              />
              <Button className="bg-primary text-background-dark font-bold px-8 py-3 rounded-lg hover:bg-primary/90 transition-all uppercase tracking-widest text-sm">
                Subscribe
              </Button>
            </form>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-background-dark/50 border border-white/10 p-4 rounded-lg">
              <div className="text-primary font-bold text-xl mb-1">
                {farmStats.tolerance}
              </div>
              <div className="text-white/40 text-[10px] uppercase tracking-widest">
                Avg Tolerance
              </div>
            </div>
            <div className="bg-background-dark/50 border border-white/10 p-4 rounded-lg">
              <div className="text-primary font-bold text-xl mb-1">
                {farmStats.uptime}
              </div>
              <div className="text-white/40 text-[10px] uppercase tracking-widest">
                Farm Uptime Hrs
              </div>
            </div>
            <div className="bg-background-dark/50 border border-white/10 p-4 rounded-lg">
              <div className="text-primary font-bold text-xl mb-1">
                {farmStats.betaProfiles}
              </div>
              <div className="text-white/40 text-[10px] uppercase tracking-widest">
                Beta Profiles
              </div>
            </div>
            <div className="bg-background-dark/50 border border-white/10 p-4 rounded-lg">
              <div className="text-primary font-bold text-xl mb-1">
                {farmStats.successRate}
              </div>
              <div className="text-white/40 text-[10px] uppercase tracking-widest">
                Success Rate
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
