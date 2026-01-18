"use client";

import { motion } from "motion/react";
import { Star, Upload } from "lucide-react";
import { FieldReport } from "@/data/reviews";
import VisualDocCarousel from "./visual-doc-carousel";
import { VisualDoc } from "@/data/reviews";

interface FieldReportsProps {
  reports: FieldReport[];
  visualDocs: VisualDoc[];
  aggregateScore: number;
  totalReports: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex text-primary">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={i < rating ? "fill-1" : "text-slate-600"}
          size={16}
        />
      ))}
    </div>
  );
}

export default function FieldReports({ reports, visualDocs, aggregateScore, totalReports }: FieldReportsProps) {
  return (
    <section className="mt-24 mb-24 border-t border-white/5 pt-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-white mb-4">
            Community Field Reports
          </h2>
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-5xl font-black mono-font text-white">
                {aggregateScore.toFixed(1)}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                Aggregate Score
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <StarRating rating={Math.round(aggregateScore)} />
              <span className="text-xs text-slate-400 font-medium">
                Based on {totalReports} successful deployments
              </span>
            </div>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-4 border-2 border-primary text-primary font-bold tracking-widest uppercase hover:bg-primary/10 transition-all flex items-center gap-2 neon-border"
        >
          <Upload className="text-lg" />
          Upload Your Field Report
        </motion.button>
      </div>

      <VisualDocCarousel visualDocs={visualDocs} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, index) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white/5 border border-white/10 p-6 rounded-lg relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-2 opacity-20">
              <span className="text-[10px] font-mono">ID:{report.reportId}</span>
            </div>
            <div className="flex justify-between items-start mb-4">
              <div className="flex flex-col">
                <span className="font-bold text-white tracking-tight">{report.userName}</span>
                <span className="text-[10px] font-mono text-primary uppercase">
                  Printed in {report.material}
                </span>
              </div>
              <StarRating rating={report.rating} />
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              {report.review}
            </p>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                {report.date}
              </span>
              {report.verified && (
                <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold uppercase">
                  Verified Lab Report
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-xs font-bold uppercase tracking-[0.3em] text-primary hover:text-white transition-colors border-b border-primary/20 pb-1"
        >
          Load More Archived Reports
        </motion.button>
      </div>
    </section>
  );
}
