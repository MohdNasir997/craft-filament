'use client'
import { motion } from "motion/react";
import Link from "next/link";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import MakerOfTheMonth from "@/components/sections/community/maker-of-month";
import JoinCollective from "@/components/sections/community/join-collective";
import PrintShowcase from "@/components/sections/community/print-showcase";
import PrintFarmNews from "@/components/sections/community/print-farm-news";

const communityFooterLinks = [
  { label: "Community Guidelines", href: "/community-guidelines" },
  { label: "Submit Link Print", href: "/submit-print" },
  { label: "API Access", href: "/api-access" },
];

export default function CommunityPage() {
  return (
    <main className="min-h-screen industrial-grid">
        <Navbar />
      <div className="py-12 px-6 md:px-20 max-w-[1400px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20"
        >
          <div className="lg:col-span-2">
            <MakerOfTheMonth />
          </div>
          <div>
            <JoinCollective />
          </div>
        </motion.div>

        <PrintShowcase />
        <PrintFarmNews />
      </div>

      <footer className="border-t border-white/10 px-6 md:px-20 py-10 mt-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-white/40 text-sm">
            <span>© 2026 Craft Filament Community. Built for the makers of tomorrow.</span>
          </div>
          <div className="flex gap-8 text-white/40 text-sm uppercase tracking-widest font-bold">
            <Link
              className="hover:text-primary transition-colors"
              href="#"
            >
              Community Guidelines
            </Link>
            <Link
              className="hover:text-primary transition-colors"
              href="#"
            >
              Submit Link Print
            </Link>
            <Link
              className="hover:text-primary transition-colors"
              href="#"
            >
              API Access
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
