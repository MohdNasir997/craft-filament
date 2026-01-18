"use client";

import { materials } from "@/data/materials";

export default function MaterialGrid() {
  return (
    <section className="w-full bg-surface-dark/20 py-20 md:py-24 border-y border-white/5" id="materials">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10 lg:mb-12 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl font-black uppercase italic tracking-tighter">
            Material <span className="text-primary">Selector</span>
          </h2>
          <p className="text-white/50 text-xs sm:text-sm mt-2 font-mono">
            Select polymer base for technical documentation
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {materials.map((material) => (
            <div
              key={material.id}
              className={`group relative p-6 sm:p-8 bg-surface-dark border border-border-dark hover:border-primary transition-all duration-300`}
            >
              <div className="absolute top-4 right-4 text-[10px] font-mono text-white/20 group-hover:text-primary">
                {material.code}
              </div>
              <h3 className="text-3xl sm:text-4xl font-black mb-2 italic">
                {material.name}
              </h3>
              <p className="text-sm text-white/40 mb-6">
                {material.description}
              </p>
              <div className="flex flex-col gap-2">
                <div className="h-1 bg-background-dark w-full">
                  <div
                    className={`h-full ${material.color === 'primary' ? 'bg-primary' : 'bg-white/50'}`}
                  ></div>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-primary">
                  {material.precision}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
