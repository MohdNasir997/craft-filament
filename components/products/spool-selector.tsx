"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { SpoolWeight } from "@/data/products";

interface SpoolSelectorProps {
  spoolWeights: SpoolWeight[];
  onWeightChange: (weight: SpoolWeight) => void;
}

export default function SpoolSelector({ spoolWeights, onWeightChange }: SpoolSelectorProps) {
  const [selectedWeight, setSelectedWeight] = useState(0);

  const handleWeightSelect = (index: number) => {
    setSelectedWeight(index);
    onWeightChange(spoolWeights[index]);
  };

  return (
    <div>
      <label className="block text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
        Select Spool Weight
      </label>
      <div className="flex gap-4">
        {spoolWeights.map((spool, index) => (
          <motion.button
            key={spool.weight}
            onClick={() => handleWeightSelect(index)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
              flex-1 py-4 px-6 rounded-lg border-2 flex flex-col items-center justify-center gap-1 transition-all
              ${selectedWeight === index
                ? 'border-primary bg-primary/5'
                : 'border-white/10 bg-transparent hover:border-white/30'
              }
            `}
          >
            <span className="text-lg font-bold mono-font">{spool.weight}</span>
            <span className={`text-xs font-medium ${selectedWeight === index ? 'text-primary' : 'text-slate-400'}`}>
              ${spool.price.toFixed(2)}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
