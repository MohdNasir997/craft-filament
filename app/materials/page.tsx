'use client'
import { motion } from "motion/react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import MaterialCard from "@/components/sections/materials/material-card";
import TDSTable from "@/components/sections/materials/tds-table";
import MaterialsFooterCTA from "@/components/sections/materials/footer-cta";
import { materials } from "@/data/materials";



export default function MaterialsPage() {
  return (
    <main className="min-h-screen industrial-grid">
      <Navbar />
      <div className="py-12 px-6 md:px-20 max-w-[1280px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 border-l-4 border-primary pl-6"
        >
          <h2 className="text-white text-4xl font-bold leading-tight tracking-tight uppercase">
            Engineered Performance
          </h2>
          <p className="text-white/60 text-lg font-normal leading-relaxed mt-2 max-w-2xl">
            Industrial-grade consistency for professional 3D printing applications. Tested for
            dimensional accuracy and mechanical integrity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {materials.map((material, index) => (
            <MaterialCard key={material.id} material={material} index={index} />
          ))}
        </div>

        <TDSTable />
        <MaterialsFooterCTA />
      </div>

      <Footer />
    </main>
  );
}
