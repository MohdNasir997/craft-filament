"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ShoppingCart, Heart, Shield, CheckCircle } from "lucide-react";
import { Product, SpoolWeight } from "@/data/products";

interface ProductDetailsProps {
  product: Product;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex text-primary">
      {[...Array(5)].map((_, i) => (
        <CheckCircle
          key={i}
          className={i < rating ? "fill-1" : "text-slate-600"}
          size={16}
        />
      ))}
    </div>
  );
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedPrice, setSelectedPrice] = useState(product.price);

  const handleWeightChange = (weight: SpoolWeight) => {
    setSelectedPrice(weight.price);
  };

  return (
    <div className="flex flex-col">
      <div className="mb-6">
        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-4">
          Engineering Grade
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-2 uppercase">
          {product.name}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
          {product.description}
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mono-font">
          ${selectedPrice.toFixed(2)}{' '}
          <span className="text-lg font-normal text-slate-500">
            — {product.priceRange.split('—')[1].trim()}
          </span>
        </h2>
        <div className="flex items-center gap-2 mt-2">
          <StarRating rating={Math.round(product.rating)} />
          <span className="text-sm text-slate-400 font-medium">
            {product.rating.toFixed(1)} ({product.reviews} Field Reports)
          </span>
        </div>
      </div>

      <div className="mb-8">
        <label className="block text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
          Select Spool Weight
        </label>
        <div className="flex gap-4">
          {product.spoolWeights.map((spool) => (
            <motion.button
              key={spool.weight}
              onClick={() => handleWeightChange(spool)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                flex-1 py-4 px-6 rounded-lg border-2 flex flex-col items-center justify-center gap-1 transition-all
                ${selectedPrice === spool.price
                  ? 'border-primary bg-primary/5'
                  : 'border-white/10 bg-transparent hover:border-white/30'
                }
              `}
            >
              <span className="text-lg font-bold mono-font">{spool.weight}</span>
              <span className={`text-xs font-medium ${selectedPrice === spool.price ? 'text-primary' : 'text-slate-400'}`}>
                ${spool.price.toFixed(2)}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 mb-10">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 bg-primary text-background-dark font-bold text-lg rounded-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3 neon-glow"
        >
          <ShoppingCart className="w-5 h-5" />
          ADD TO CART
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 border border-white/10 hover:bg-white/5 font-bold rounded-lg transition-all flex items-center justify-center gap-3"
        >
          <Heart className="w-5 h-5" />
          SAVE TO WISHLIST
        </motion.button>
      </div>

      <div className="grid grid-cols-2 gap-4 py-6 border-t border-white/10">
        <div className="flex items-center gap-3">
          <Shield className="text-primary w-5 h-5" />
          <span className="text-sm font-medium uppercase tracking-tighter">
            ROHS Compliant
          </span>
        </div>
        <div className="flex items-center gap-3">
          <CheckCircle className="text-primary w-5 h-5" />
          <span className="text-sm font-medium uppercase tracking-tighter">
            ±0.03mm Tolerance
          </span>
        </div>
      </div>
    </div>
  );
}
