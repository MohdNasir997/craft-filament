"use client";

import { motion } from "motion/react";
import { missionData } from "@/data/about";
import * as LucideIcons from "lucide-react";

export default function MissionSection() {
  return (
    <section className="py-24 px-6 md:px-20 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left Column - Mission Statement */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4"
        >
          <h2 className="text-3xl font-bold uppercase tracking-tighter mb-6">
            {missionData.title}
          </h2>
          <div className="h-1 w-20 bg-primary mb-8" />
          <p className="text-white/60 leading-relaxed font-mono text-sm">
            {missionData.description}
          </p>
        </motion.div>

        {/* Right Column - Feature Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {missionData.features.map((feature, index) => {
            const IconComponent = LucideIcons[
              feature.icon as keyof typeof LucideIcons
            ] as React.ComponentType<React.SVGProps<SVGSVGElement>>;

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 border border-white/10 bg-white/5 hover:border-primary/50 transition-colors group"
              >
                {IconComponent && (
                  <IconComponent className="text-primary mb-6 w-10 h-10" />
                )}
                <h4 className="text-white font-bold uppercase tracking-widest mb-3">
                  {feature.title}
                </h4>
                <p className="text-white/40 text-xs font-mono">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
