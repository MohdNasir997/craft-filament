"use client";

import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-[100] w-full border-b border-white/5 bg-background-dark/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-primary rounded-sm">
            <svg
              className="size-6 text-background-dark"
              fill="none"
              viewBox="0 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z"
                fill="currentColor"
              ></path>
            </svg>
          </div>
          <h2 className="text-xl font-bold tracking-tighter uppercase italic">Craft Filament</h2>
        </div>
        <nav className="hidden lg:flex items-center gap-10">
          <a
            className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors"
            href="#materials"
          >
            Materials
          </a>
          <a
            className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors"
            href="#specs"
          >
            Technical Specs
          </a>
          <a
            className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors"
            href="#eco"
          >
            Eco-Thread
          </a>
          <a
            className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors"
            href="#community"
          >
            Community
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <Button className="hidden sm:block bg-primary text-background-dark px-6 py-2 rounded-lg font-bold text-sm tracking-wide uppercase hover:brightness-110 transition-all">
            Shop
          </Button>
          <button
            className="lg:hidden p-2 text-white hover:text-primary transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="text-3xl" />
          </button>
        </div>
      </div>
    </header>
  );
}
