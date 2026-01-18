"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function NewsletterForm() {
  return (
    <section className="py-20 md:py-24 max-w-4xl mx-auto px-6 text-center">
      <h2 className="text-white text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-8">
        Ready to <span className="text-primary">Calibrate?</span>
      </h2>
      <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 md:mb-24">
        <Button className="bg-primary text-background-dark px-10 py-5 rounded-lg font-black uppercase tracking-widest text-lg hover:scale-105 transition-all shadow-[0_0_50px_-10px_rgba(13,242,242,0.15)]">
          Get Your Sample Pack
        </Button>
      </div>
      <div className="p-6 md:p-8 bg-surface-dark border border-border-dark rounded-xl max-w-2xl mx-auto">
        <h3 className="text-xl font-bold uppercase italic tracking-tighter mb-2">
          Join the Print Farm
        </h3>
        <p className="text-white/40 text-sm mb-6">
          Exclusive access to new material drops and technical webinars.
        </p>
        <form className="flex flex-col sm:flex-row gap-2">
          <Input
            className="flex-1 bg-background-dark border-border-dark text-white font-mono text-sm focus:ring-primary focus:border-primary px-4 py-3 rounded-lg"
            placeholder="OPERATOR@FACILITY.COM"
            type="email"
          />
          <Button
            type="submit"
            className="bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-widest text-xs px-6 py-3 rounded-lg transition-all border border-white/10"
          >
            Register
          </Button>
        </form>
      </div>
    </section>
  );
}

