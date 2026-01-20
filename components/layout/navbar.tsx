"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Materials", href: "/materials" },
  { label: "About Us", href: "/about" },
  { label: "Eco-Thread", href: "/#eco" },
  { label: "Community", href: "/community" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-[100] w-full border-b border-white/5 bg-background-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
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
            </Link>
         
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors"
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button asChild  className="hidden sm:flex bg-primary text-background-dark px-6 py-2 rounded-lg font-bold text-sm tracking-wide uppercase hover:brightness-110 transition-all items-center gap-2">
              <Link href={'/materials'}>
              <ShoppingCart className="w-4 h-4" />
              Shop
              </Link>
            </Button>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-white hover:text-primary transition-colors"
              aria-label="Open navigation menu"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="text-3xl" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-80 bg-background-dark z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6">
                {/* Close Button */}
                <Button
                  className="absolute top-20 right-8 p-2 text-white hover:text-primary transition-colors"
                  aria-label="Close navigation menu"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="text-3xl" />
                </Button>

                {/* Mobile Navigation Links */}
                <nav className="flex flex-col gap-2 mt-16 justify-center">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      className="text-lg font-medium py-4 px-4 rounded-lg hover:bg-white/5 hover:text-primary transition-colors"
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                {/* Mobile Shop Button */}
                <div className="mt-8">
                  <Button asChild className="w-full bg-primary text-background-dark px-6 py-3 rounded-lg font-bold text-sm tracking-wide uppercase hover:brightness-110 transition-all items-center justify-center gap-2">
                    <Link href={'/materials'}>
                    <ShoppingCart className="w-4 h-4" />
                    Shop
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
