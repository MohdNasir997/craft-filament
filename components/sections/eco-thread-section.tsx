"use client";

import { motion } from "motion/react";
import { ecoThreadData } from "@/data/about";
import * as LucideIcons from "lucide-react";

export default function EcoThreadSection() {
  return (
    <section className="py-24 px-6 md:px-20 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column - Description */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] text-[10px] font-mono uppercase tracking-widest mb-6">
            {ecoThreadData.badge}
          </div>

          {/* Title */}
          <h2 className="text-4xl font-bold uppercase tracking-tighter mb-6">
            {ecoThreadData.title}
          </h2>

          {/* Description */}
          <p className="text-white/60 mb-8 font-mono text-sm leading-loose">
            {ecoThreadData.description}
          </p>

          {/* Benefits List */}
          <ul className="space-y-4">
            {ecoThreadData.benefits.map((benefit, index) => {
              const IconComponent = LucideIcons[
                benefit.icon as keyof typeof LucideIcons
              ] as React.ComponentType<React.SVGProps<SVGSVGElement>>;

              return (
                <motion.li
                  key={benefit.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-4 text-sm font-mono text-white/80"
                >
                  {IconComponent && (
                    <IconComponent className="text-[#10b981] w-5 h-5" />
                  )}
                  {benefit.text}
                </motion.li>
              );
            })}
          </ul>
        </motion.div>

        {/* Right Column - Stats Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Card Container */}
          <div className="bg-[#162525] border border-white/10 p-12 relative overflow-hidden">
            {/* Left Accent Line */}
            <div className="absolute top-0 left-0 w-1 h-full bg-[#10b981]" />

            {/* Circular Progress */}
            <div className="flex flex-col items-center justify-center space-y-8">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative w-48 h-48"
              >
                {/* Outer dashed circle */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-4 border-dashed border-[#10b981]/20 rounded-full"
                />

                {/* Inner solid circle */}
                <div className="absolute inset-4 border-4 border-[#10b981] rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-[#10b981] font-mono">
                      {ecoThreadData.stats.recyclable}
                    </div>
                    <div className="text-[10px] text-white/40 uppercase tracking-widest">
                      Recyclable
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-8 w-full">
                <div className="text-center border-r border-white/10">
                  <div className="text-xl font-bold font-mono">
                    {ecoThreadData.stats.co2Saved}
                  </div>
                  <div className="text-[10px] text-white/40 uppercase">
                    {ecoThreadData.stats.co2Label}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold font-mono">
                    {ecoThreadData.stats.landfillWaste}
                  </div>
                  <div className="text-[10px] text-white/40 uppercase">
                    {ecoThreadData.stats.wasteLabel}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Corners */}
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary/20" />
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary/20" />
        </motion.div>
      </div>
    </section>
  );
}
