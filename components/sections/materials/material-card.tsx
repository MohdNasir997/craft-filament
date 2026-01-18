"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Shield, Sun, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Material } from "@/data/materials";

const iconMap = {
  "precision-manufacturing": Settings,
  shield: Shield,
  sun: Sun,
};

interface MaterialCardProps {
  material: Material;
  index: number;
}

export default function MaterialCard({ material, index }: MaterialCardProps) {
  const Icon = iconMap[material.icon as keyof typeof iconMap] || Settings;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col bg-white/5 border border-white/10 rounded-xl overflow-hidden glow-border transition-all duration-300"
    >
      <div className="relative h-64 w-full">
        <Image
          src={material.image}
          alt={`${material.name} 3D printing filament spool`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4">
          <span className="bg-primary/20 text-primary px-2 py-1 rounded text-xs font-bold border border-primary/30 tracking-widest">
            {material.badge}
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-white text-2xl font-bold">{material.name}</h3>
          <Icon className="text-primary" />
        </div>
        <p className="text-white/60 text-sm leading-relaxed mb-6">
          {material.description}
        </p>
        <div className="flex gap-4">
          <Link href={`/products/${material.id}`}>
            <Button
              variant="outline"
              className="flex-1 border-primary text-primary hover:bg-primary hover:text-background-dark text-xs font-bold py-2 rounded transition-colors uppercase tracking-widest"
            >
              Specs
            </Button>
          </Link>
          <Link href={`/products/${material.id}`}>
            <Button
              variant="secondary"
              className="flex-1 bg-white/10 hover:bg-white/20 text-white text-xs font-bold py-2 rounded transition-colors uppercase tracking-widest"
            >
              Order
            </Button>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
