import Link from "next/link";
import { Share } from "lucide-react";

const footerLinks = [
  { label: "Materials", href: "/materials" },
  { label: "TDS", href: "/#tds" },
  { label: "Privacy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-background-dark py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3 opacity-50 grayscale hover:grayscale-0 transition-all">
          <svg
            className="size-5 text-white"
            fill="none"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z"
              fill="currentColor"
            ></path>
          </svg>
          <h2 className="text-sm font-bold tracking-tighter uppercase italic">Craft Filament</h2>
        </div>
        <nav className="flex flex-wrap justify-center gap-6 md:gap-8 text-xs font-bold uppercase tracking-widest text-white/40">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              className="hover:text-primary transition-colors"
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-4">
          <a
            className="size-10 flex items-center justify-center rounded-full bg-surface-dark border border-border-dark text-white/50 hover:text-primary hover:border-primary/50 transition-all"
            href="#"
            aria-label="Share on social media"
          >
            <Share className="text-[18px]" />
          </a>
        </div>
      </div>
      <p className="text-[10px] text-center md:text-left uppercase tracking-widest text-white/30">
        ©2026 Craft Filament. Precision is Standard.
      </p>
    </footer>
  );
}
