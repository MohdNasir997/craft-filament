"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { laboratoryData } from "@/data/about";
import * as LucideIcons from "lucide-react";

export default function LaboratorySection() {
  return (
    <section className="py-24 bg-white/[0.02] border-y border-white/10">
      <div className="px-6 md:px-20 max-w-[1440px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold uppercase tracking-tighter italic">
            {laboratoryData.title}
          </h2>
          <p className="text-white/40 font-mono text-sm mt-2">
            {laboratoryData.description}
          </p>
        </motion.div>

        {/* Equipment Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {laboratoryData.equipment.map((item, index) => {
            const IconComponent = LucideIcons[
              item.icon as keyof typeof LucideIcons
            ] as React.ComponentType<React.SVGProps<SVGSVGElement>>;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="aspect-square bg-white/5 border border-white/10 overflow-hidden relative group"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-4 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-primary uppercase">
                    {item.name}
                  </span>
                  {IconComponent && (
                    <IconComponent className="text-white/20 w-10 h-10" />
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
