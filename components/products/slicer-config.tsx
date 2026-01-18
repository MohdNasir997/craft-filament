"use client";

import { motion } from "motion/react";
import { Thermometer, Layers, Gauge } from "lucide-react";
import { SlicerConfig } from "@/data/slicer-configs";

interface SlicerConfigProps {
  config: SlicerConfig;
}

export default function SlicerConfigComponent({ config }: SlicerConfigProps) {
  const configs = [
    {
      icon: Thermometer,
      label: 'Nozzle Temperature',
      value: `${config.nozzleTemp}°C`,
      paramCode: 'PARAM_01'
    },
    {
      icon: Layers,
      label: 'Bed Temperature',
      value: `${config.bedTemp}°C`,
      paramCode: 'PARAM_02'
    },
    {
      icon: Gauge,
      label: 'Print Speed',
      value: `${config.printSpeed}mm/s`,
      paramCode: 'PARAM_03'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {configs.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white/5 border border-white/10 p-8 rounded-xl neon-border"
          >
            <div className="flex items-center justify-between mb-6">
              <Icon className="text-primary text-4xl" />
              <span className="mono-font text-xs text-slate-500">{item.paramCode}</span>
            </div>
            <h3 className="text-slate-400 uppercase text-xs font-bold mb-1 tracking-widest">
              {item.label}
            </h3>
            <p className="mono-font text-3xl font-bold text-white">
              {item.value}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
