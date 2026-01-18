import { specs } from "@/data/specs";

export default function TechSpecs() {
  return (
    <section className="py-20 md:py-24 max-w-7xl mx-auto px-6 font-mono" id="specs">
      <div className="bg-background-dark border border-border-dark rounded-xl overflow-hidden">
        <div className="bg-surface-dark px-6 py-3 border-b border-border-dark flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-3 rounded-full bg-red-500/50"></div>
            <div className="size-3 rounded-full bg-yellow-500/50"></div>
            <div className="size-3 rounded-full bg-green-500/50"></div>
            <span className="ml-4 text-[10px] uppercase tracking-widest text-white/40 font-bold hidden sm:inline">
              SLICER_V2.0_PRESET.TDS
            </span>
            <span className="ml-2 text-[10px] uppercase tracking-widest text-white/40 font-bold sm:hidden">
              PRESET_TDS
            </span>
          </div>
          <span className="text-[10px] text-primary">READY_FOR_GCODE</span>
        </div>
        <div className="p-6 md:p-8 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-white/5 text-primary text-xs uppercase tracking-widest">
                <th className="pb-4 font-bold">Material Grade</th>
                <th className="pb-4 font-bold">Nozzle Temp</th>
                <th className="pb-4 font-bold">Bed Temp</th>
                <th className="pb-4 font-bold">Tensile Strength</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-white/5">
              {specs.map((spec, index) => (
                <tr
                  key={index}
                  className="hover:bg-primary/5 transition-colors"
                >
                  <td className="py-4 font-bold">{spec.material}</td>
                  <td className="py-4">{spec.nozzleTemp}</td>
                  <td className="py-4">{spec.bedTemp}</td>
                  <td className="py-4 text-primary">{spec.tensileStrength}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
