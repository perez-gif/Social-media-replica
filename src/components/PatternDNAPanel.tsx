import React, { useState } from "react";
import {
  Sparkles,
  Copy,
  Check,
  Clock,
  Hash,
  MessageSquare,
  Palette,
  Type,
  Sun,
  Flame,
  ArrowRight,
  BarChart3,
  Calendar,
} from "lucide-react";
import { AestheticFingerprint, PatternDNA } from "../types";

interface PatternDNAPanelProps {
  aestheticFingerprint: AestheticFingerprint;
  patternDNA: PatternDNA;
  onUseHookFormula?: (hook: string) => void;
}

export const PatternDNAPanel: React.FC<PatternDNAPanelProps> = ({
  aestheticFingerprint,
  patternDNA,
  onUseHookFormula,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedHook, setCopiedHook] = useState<string | null>(null);

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const copyHook = (hook: string) => {
    navigator.clipboard.writeText(hook);
    setCopiedHook(hook);
    setTimeout(() => setCopiedHook(null), 2000);
  };

  return (
    <div id="pattern-dna-panel" className="flex flex-col gap-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-2xl p-6 sm:p-7 text-white shadow-xl shadow-blue-500/10">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-xl bg-white/20 border border-white/30 backdrop-blur-md flex items-center justify-center text-white shadow-md">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-tight">
              Reverse-Engineered Pattern DNA
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 mt-0.5">
              The algorithmic aesthetic blueprint, hook psychology, and timing formula extracted from the account.
            </p>
          </div>
        </div>
      </div>

      {/* Grid of DNA Modules (Blue and White) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Module 1: Color & Visual Aesthetic */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
              <Palette className="h-4 w-4 text-blue-600" />
              <span>Color & Lighting DNA</span>
            </div>
            <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
              {aestheticFingerprint.themeName}
            </span>
          </div>

          {/* Color Swatches */}
          <div className="flex flex-col gap-2">
            <span className="text-xs text-slate-500 font-semibold">Dominant Color Palette:</span>
            <div className="grid grid-cols-5 gap-2">
              {aestheticFingerprint.colorPalette.map((hex, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => copyHex(hex)}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer"
                  title={`Click to copy ${hex}`}
                >
                  <div
                    className="w-full h-12 rounded-xl border border-slate-300 shadow-2xs transition-transform group-hover:scale-105 flex items-center justify-center"
                    style={{ backgroundColor: hex }}
                  >
                    {copiedHex === hex && (
                      <Check className="h-4 w-4 text-white drop-shadow-md" />
                    )}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-600 group-hover:text-blue-600 uppercase">
                    {hex}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-3 border-t border-slate-100 text-xs">
            <div className="flex items-start gap-2">
              <Sun className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-700">Lighting & Atmosphere: </span>
                <span className="text-slate-600">{aestheticFingerprint.lightingStyle}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Type className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-700">Typography Pairing: </span>
                <span className="text-slate-600">{aestheticFingerprint.typographyStyle}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Module 2: Hook Psychological Formulas */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
              <Flame className="h-4 w-4 text-orange-500" />
              <span>Hook Psychology Formulas</span>
            </div>
            <span className="text-[10px] font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200">
              High Retention
            </span>
          </div>

          <p className="text-xs text-slate-500 font-medium">
            Top 3 opening hook templates driving first-3-second retention:
          </p>

          <div className="flex flex-col gap-2.5">
            {patternDNA.hookFormulas.map((hook, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col gap-2 hover:border-blue-300 transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800 leading-snug">
                    "{hook}"
                  </span>
                  <button
                    type="button"
                    onClick={() => copyHook(hook)}
                    className="text-slate-400 hover:text-blue-600 p-1 rounded hover:bg-white transition-colors shrink-0"
                    title="Copy Hook"
                  >
                    {copiedHook === hook ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
                {onUseHookFormula && (
                  <button
                    type="button"
                    onClick={() => onUseHookFormula(hook)}
                    className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 self-start cursor-pointer"
                  >
                    <span>Use in Generator</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Module 3: Caption Anatomy & Formatting Structure */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
              <MessageSquare className="h-4 w-4 text-blue-600" />
              <span>Caption Rhythm & Anatomy</span>
            </div>
            <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
              ~{patternDNA.averageWordCount} Words
            </span>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed font-mono">
            <span className="text-blue-600 font-bold block mb-1">Extracted Structural Flow:</span>
            {patternDNA.captionStructure}
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-slate-100 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium">Emoji Density:</span>
              <span className="text-slate-800 font-bold">{patternDNA.emojiDensity}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium">Signature Emojis:</span>
              <div className="flex items-center gap-1.5 text-sm">
                {patternDNA.favoriteEmojis.map((emoji, eIdx) => (
                  <span key={eIdx} className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                    {emoji}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Module 4: Hashtag Strategy Breakdown */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4 md:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
              <Hash className="h-4 w-4 text-blue-600" />
              <span>3-Tier Hashtag Architecture</span>
            </div>
            <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
              {patternDNA.hashtagStrategy.density}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Broad Tier */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex flex-col gap-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                1. Broad (1M+ Posts)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {patternDNA.hashtagStrategy.broadTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Niche Tier */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex flex-col gap-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                2. Niche (50k - 500k)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {patternDNA.hashtagStrategy.nicheTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Community Tier */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex flex-col gap-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                3. High-Intent Community
              </span>
              <div className="flex flex-wrap gap-1.5">
                {patternDNA.hashtagStrategy.communityTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Module 5: Posting Cadence & Heatmap */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
              <Clock className="h-4 w-4 text-blue-600" />
              <span>Cadence & Peak Timing</span>
            </div>
            <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
              {patternDNA.postingCadence.frequencyPerWeek}x Weekly ({patternDNA.postingCadence.timezone})
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <span className="text-xs text-slate-500 font-semibold block mb-1.5">
                Optimal Peak Hours:
              </span>
              <div className="flex flex-wrap gap-2">
                {patternDNA.postingCadence.bestTimes.map((time, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 bg-blue-50 border border-blue-200 px-3 py-1 rounded-lg text-xs font-mono font-bold text-blue-700"
                  >
                    <Clock className="h-3 w-3 text-blue-600" />
                    <span>{time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <span className="text-xs text-slate-500 font-semibold block mb-1.5">
                High-Engagement Days:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(
                  (day) => {
                    const isBest = patternDNA.postingCadence.bestDays.includes(day);
                    return (
                      <span
                        key={day}
                        className={`text-xs px-2.5 py-1 rounded-md font-semibold ${
                          isBest
                            ? "bg-blue-600 text-white font-bold shadow-2xs"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {day.slice(0, 3)}
                      </span>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
