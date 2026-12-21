import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Copy, Check, Sparkles, Layers, Image as ImageIcon } from "lucide-react";
import { CarouselSlide } from "../types";

interface CarouselSlideViewerProps {
  slides: CarouselSlide[];
  title?: string;
  defaultAccentColor?: string;
  className?: string;
  compact?: boolean;
}

export const CarouselSlideViewer: React.FC<CarouselSlideViewerProps> = ({
  slides = [],
  title,
  defaultAccentColor = "#3B82F6",
  className = "",
  compact = false,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!slides || slides.length === 0) {
    return (
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 text-center text-slate-500 text-sm">
        No slides available
      </div>
    );
  }

  const currentSlide = slides[currentSlideIndex] || slides[0];
  const accent = currentSlide.accentColor || defaultAccentColor;

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const copySlideText = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `[Slide ${currentSlide.slideNumber}/${slides.length}]\n${currentSlide.badge || ""}\n${currentSlide.headline}\n${currentSlide.subheadline}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {/* Slide Container (1:1 or 4:5 aspect ratio) */}
      <div
        id={`carousel-canvas-${currentSlide.slideNumber}`}
        className={`relative w-full rounded-xl overflow-hidden border border-slate-800 transition-all select-none shadow-2xl ${
          compact ? "aspect-square p-5" : "aspect-square sm:aspect-[4/5] p-6 sm:p-8"
        }`}
        style={{
          background: `radial-gradient(circle at 85% 15%, ${accent}25 0%, transparent 60%), linear-gradient(145deg, #0d131f 0%, #080c14 100%)`,
        }}
      >
        {/* Subtle grid texture overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Top Bar inside Slide */}
        <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span
              className="text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider text-white shadow-sm"
              style={{ backgroundColor: accent }}
            >
              {currentSlide.badge || `SLIDE 0${currentSlide.slideNumber}`}
            </span>
          </div>

          <div className="flex items-center gap-1 text-[11px] font-mono font-medium text-slate-400 bg-slate-900/90 border border-slate-800 px-2 py-0.5 rounded-md">
            <span>{currentSlideIndex + 1}</span>
            <span>/</span>
            <span>{slides.length}</span>
          </div>
        </div>

        {/* Slide Content Body */}
        <div className="relative z-10 h-[calc(100%-4.5rem)] flex flex-col justify-center gap-3.5 my-auto">
          <h3
            className={`font-black tracking-tight text-white leading-tight ${
              compact ? "text-base sm:text-lg" : "text-xl sm:text-2xl md:text-3xl"
            }`}
          >
            {currentSlide.headline}
          </h3>

          <div
            className="w-12 h-1 rounded-full"
            style={{ backgroundColor: accent }}
          />

          <p
            className={`text-slate-300 font-normal leading-relaxed ${
              compact ? "text-xs line-clamp-3" : "text-sm sm:text-base text-slate-300"
            }`}
          >
            {currentSlide.subheadline}
          </p>
        </div>

        {/* Bottom Slide Decor */}
        <div className="relative z-10 flex items-center justify-between pt-3 border-t border-slate-800/80 text-[10px] text-slate-400">
          <div className="flex items-center gap-1.5 font-semibold">
            <Layers className="h-3 w-3 text-slate-400" />
            <span className="truncate max-w-[140px]">{title || "Social Mirror Autopilot"}</span>
          </div>
          <span className="font-semibold text-slate-400">Swipe 👉</span>
        </div>

        {/* Interactive Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          title="Previous Slide"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-slate-900/85 hover:bg-slate-800 border border-slate-700 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 z-20 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          title="Next Slide"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-slate-900/85 hover:bg-slate-800 border border-slate-700 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 z-20 cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Slide Pagination Dots & Action Buttons */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentSlideIndex(idx);
              }}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === currentSlideIndex
                  ? "w-6 bg-indigo-500 shadow-sm"
                  : "w-2 bg-slate-700 hover:bg-slate-600"
              }`}
              title={`Jump to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={copySlideText}
          className="flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-slate-200 transition-colors py-1 px-2 rounded hover:bg-slate-800"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy Slide</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
