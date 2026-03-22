"use client";

import { useState, useEffect, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Presentation({ slides }: { slides: ReactNode[] }) {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => Math.min(prev + 1, slides.length - 1));
  const prevSlide = () => setCurrent((prev) => Math.max(prev - 1, 0));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [slides.length]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-screen h-screen bg-[#FFFFF0] text-[#9B7D61] overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#FED8A6]/40 via-[#FFFFF0] to-[#FFFFF0] pointer-events-none" />
      
      <div className="w-full h-full relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 p-4 md:p-8 md:px-16 overflow-y-auto w-full h-full"
          >
            <div className="min-h-full flex flex-col justify-center items-center pb-16">
              <div className="prose prose-lg md:prose-xl max-w-4xl w-full prose-headings:font-bold prose-h1:text-[#9B7D61] prose-h2:text-[#92ADA4] prose-h3:text-[#92ADA4] prose-p:text-[#9B7D61] prose-li:text-[#9B7D61] prose-strong:text-[#9B7D61] text-[#9B7D61] prose-headings:mt-4 prose-p:my-2 prose-li:my-0">
                {slides[current]}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20 bg-[#FFFFF0]/90 px-6 py-3 rounded-full border border-[#9B7D61]/30 backdrop-blur-md shadow-lg">
        <button 
          onClick={prevSlide} 
          disabled={current === 0}
          className="p-2 rounded-full hover:bg-[#FED8A6]/50 disabled:opacity-30 transition-all text-[#92ADA4] hover:text-[#9B7D61]"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="text-sm font-medium tracking-widest text-[#9B7D61]">
          {current + 1} / {slides.length}
        </div>
        <button 
          onClick={nextSlide} 
          disabled={current === slides.length - 1}
          className="p-2 rounded-full hover:bg-[#FED8A6]/50 disabled:opacity-30 transition-all text-[#92ADA4] hover:text-[#9B7D61]"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
