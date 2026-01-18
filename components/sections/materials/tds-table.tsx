"use client";

import { motion } from "motion/react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { tdsSpecs } from "@/data/materials";

export default function TDSTable() {
  return (
    <section className="mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-white text-2xl font-bold leading-tight tracking-tight">
            Technical Data Sheet (TDS)
          </h3>
          <p className="text-white/50 text-sm mt-1">
            Comparative performance metrics across standard testing protocols.
          </p>
        </div>
        <Button
          variant="ghost"
          className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-bold uppercase tracking-widest"
        >
          <Download className="size-[18px]" />
          Export Full PDF Report
        </Button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.02]">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-white/5">
              <th className="p-4 text-xs font-bold text-white/40 uppercase tracking-widest border-b border-white/10">
                Property
              </th>
              <th className="p-4 text-xs font-bold text-white/40 uppercase tracking-widest border-b border-white/10">
                Test Method
              </th>
              <th className="p-4 text-xs font-bold text-primary uppercase tracking-widest border-b border-white/10">
                PLA Series
              </th>
              <th className="p-4 text-xs font-bold text-primary uppercase tracking-widest border-b border-white/10">
                PETG Series
              </th>
              <th className="p-4 text-xs font-bold text-primary uppercase tracking-widest border-b border-white/10">
                ASA Pro
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {tdsSpecs.map((spec, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="hover:bg-white/[0.03] transition-colors"
              >
                <td className="p-4 text-sm font-medium text-white">
                  {spec.property}
                </td>
                <td className="p-4 text-xs text-white/40 italic">
                  {spec.testMethod}
                </td>
                <td className="p-4 text-sm font-mono text-primary">
                  {spec.pla}
                </td>
                <td className="p-4 text-sm font-mono text-primary">
                  {spec.petg}
                </td>
                <td className="p-4 text-sm font-mono text-primary">
                  {spec.asa}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
