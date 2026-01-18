"use client";

import { motion } from "motion/react";
import { EngineeringSpec } from "@/data/engineering-specs";

interface EngineeringProfileProps {
  specs: EngineeringSpec[];
}

export default function EngineeringProfile({ specs }: EngineeringProfileProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-3xl font-bold mb-6 uppercase tracking-tight">
          Engineering Profile
        </h2>
        <p className="text-slate-400 text-lg mb-8">
          Our Carbon Fiber PETG is formulated for functional mechanical parts. It combines the ease of use of PETG with the stiffness of carbon fiber reinforcements, making it the perfect choice for automotive parts, drone frames, and manufacturing jigs.
        </p>
        <div className="space-y-6">
          {specs.map((spec, index) => (
            <motion.div
              key={spec.property}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col gap-2"
            >
              <div className="flex justify-between text-sm uppercase font-bold tracking-tighter">
                <span>{spec.property}</span>
                <span className="text-primary mono-font">{spec.value}</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${spec.percentage}%` }}
                  transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                  className="h-full bg-primary"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Radar Chart */}
      <div className="relative aspect-square flex items-center justify-center radar-grid border border-white/5 rounded-2xl overflow-hidden bg-slate-900/50">
        {/* Grid Lines */}
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <div className="w-full h-px bg-white/20"></div>
          <div className="h-full w-px bg-white/20"></div>
          <div className="absolute border border-white/10 rounded-full w-3/4 aspect-square"></div>
          <div className="absolute border border-white/10 rounded-full w-1/2 aspect-square"></div>
          <div className="absolute border border-white/10 rounded-full w-1/4 aspect-square"></div>
        </div>

        {/* Radar Polygon */}
        <motion.svg
          className="relative w-4/5 h-4/5 drop-shadow-[0_0_10px_rgba(13,242,242,0.5)]"
          viewBox="0 0 100 100"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <polygon
            fill="rgba(13, 242, 242, 0.2)"
            points="50,10 90,50 50,90 10,50"
            stroke="#0df2f2"
            strokeWidth="1"
          />
          <circle cx="50" cy="10" fill="#0df2f2" r="1.5" />
          <circle cx="90" cy="50" fill="#0df2f2" r="1.5" />
          <circle cx="50" cy="90" fill="#0df2f2" r="1.5" />
          <circle cx="10" cy="50" fill="#0df2f2" r="1.5" />
        </motion.svg>

        {/* Labels */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest text-primary">
          Strength
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase tracking-widest text-primary rotate-90 origin-center translate-x-1/2">
          Heat Resistance
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest text-primary">
          Flexibility
        </div>
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase tracking-widest text-primary -rotate-90 origin-center -translate-x-1/2">
          Impact
        </div>
      </div>
    </section>
  );
}
