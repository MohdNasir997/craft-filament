import Image from "next/image";

export default function EcoFeature() {
  return (
    <section className="relative py-20 md:py-24 bg-gradient-to-b from-transparent to-eco-green/10 border-t border-eco-green/20" id="eco">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="order-2 md:order-1 relative">
          <div className="absolute -inset-4 border-2 border-eco-green/20 rounded-xl"></div>
          <div className="relative bg-surface-dark/80 p-4 border border-eco-green/30 rounded-lg">
            <Image
              src="/assets/eco_threads_image.png"
              alt="Recycled cardboard spools"
              width={600}
              height={400}
              className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-500 rounded"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 size-24 border-b-2 border-r-2 border-eco-green/20"></div>
        </div>
        <div className="order-1 md:order-2 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-eco-green/10 border border-eco-green/30 text-eco-green text-[10px] font-mono uppercase tracking-widest">
            Environment Protocol
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase italic tracking-tighter mb-6">
            Eco-Thread <br />
            <span className="text-eco-green">Zero-Waste Spools</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed mb-8 font-mono">
            Precision engineering shouldn't cost the Earth. Our filaments now ship on 100% recycled, high-density cardboard spools, reducing plastic waste.
          </p>
          <ul className="space-y-4 font-mono text-sm text-eco-green/80">
            <li className="flex items-center gap-4">
              <span className="size-1.5 bg-eco-green rounded-full"></span>
              100% Biodegradable Core
            </li>
            <li className="flex items-center gap-4">
              <span className="size-1.5 bg-eco-green rounded-full"></span>
              Soy-based Industrial Inks
            </li>
            <li className="flex items-center gap-4">
              <span className="size-1.5 bg-eco-green rounded-full"></span>
              Zero-Plastic Outer Packaging
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
