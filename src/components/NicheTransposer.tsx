import React, { useState } from "react";
import {
  Compass,
  Sparkles,
  ArrowRight,
  Loader2,
  CheckCircle2,
  Send,
  Plus,
  Flame,
  Palette,
  Layers,
  Video,
  Copy,
  Check,
} from "lucide-react";
import { MirroredAccount, NicheTranspositionResult, PostItem } from "../types";
import { CarouselSlideViewer } from "./CarouselSlideViewer";
import { VideoReelPlayer } from "./VideoReelPlayer";

interface NicheTransposerProps {
  sourceAccount: MirroredAccount;
  onAddPostToSchedule: (post: PostItem) => void;
  onPublishPost: (post: PostItem) => void;
}

const PRESET_NICHES = [
  { id: "saas", name: "B2B SaaS & AI Startups", audience: "Founders, PMs, Engineers", tone: "High-authority, data-backed, actionable" },
  { id: "realestate", name: "Luxury Real Estate & Architecture", audience: "High-net-worth investors, buyers", tone: "Quiet luxury, aesthetic, exclusive" },
  { id: "fitness", name: "Longevity, Biohacking & Fitness", audience: "Biohackers, athletes, health seekers", tone: "Evidence-based, motivating, scientific" },
  { id: "finance", name: "Personal Wealth & Micro-Investing", audience: "Millennials, early investors", tone: "Direct, punchy, no-fluff, tactical" },
  { id: "ecommerce", name: "Direct-to-Consumer Sustainable Apparel", audience: "Eco-conscious modern consumers", tone: "Minimalist, authentic, design-forward" },
  { id: "culinary", name: "Specialty Coffee Roasting & Bakeries", audience: "Foodies, craft coffee enthusiasts", tone: "Warm, sensory, artisanal" },
  { id: "dentistry", name: "Cosmetic Dentistry & Aesthetic Med", audience: "Patients seeking smile transformations", tone: "Clinical excellence, trustworthy, polished" },
  { id: "crypto", name: "Web3 Infrastructure & Decentralized AI", audience: "Developers, crypto natives", tone: "Visionary, technical, high-conviction" },
];

export const NicheTransposer: React.FC<NicheTransposerProps> = ({
  sourceAccount,
  onAddPostToSchedule,
  onPublishPost,
}) => {
  const [selectedNiche, setSelectedNiche] = useState<string>("B2B SaaS & AI Startups");
  const [customNiche, setCustomNiche] = useState<string>("");
  const [targetAudience, setTargetAudience] = useState<string>("Founders, Product Leaders, and AI Engineers");
  const [toneModifier, setToneModifier] = useState<string>("High-authority, data-backed, tactical and punchy");
  const [isTransposing, setIsTransposing] = useState<boolean>(false);
  const [transposedResult, setTransposedResult] = useState<NicheTranspositionResult | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeNicheName = customNiche.trim() || selectedNiche;

  const handleTranspose = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!activeNicheName) return;

    setIsTransposing(true);
    try {
      const response = await fetch("/api/gemini/niche-transpose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetNiche: activeNicheName,
          targetAudience,
          toneModifier,
          sourcePattern: {
            theme: sourceAccount.aestheticFingerprint.themeName,
            colorPalette: sourceAccount.aestheticFingerprint.colorPalette,
            captionStructure: sourceAccount.patternDNA.captionStructure,
            hookFormulas: sourceAccount.patternDNA.hookFormulas,
            postingCadence: sourceAccount.patternDNA.postingCadence,
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to transpose pattern");
      }

      const data: NicheTranspositionResult = await response.json();
      setTransposedResult(data);
    } catch (err) {
      console.error("Transposition error:", err);
    } finally {
      setIsTransposing(false);
    }
  };

  const copyCaption = (post: PostItem) => {
    const text = `${post.caption}\n\n${(post.hashtags || []).join(" ")}`;
    navigator.clipboard.writeText(text);
    setCopiedId(post.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="niche-transposer-view" className="flex flex-col gap-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-2xl p-6 sm:p-7 text-white shadow-xl shadow-blue-500/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="h-11 w-11 rounded-xl bg-white/20 border border-white/30 backdrop-blur-md flex items-center justify-center text-white shadow-md">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-tight">
                Cross-Niche Pattern Transposer
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 mt-0.5">
                Clone winning hook psychology, aesthetic DNA, and cadence from{" "}
                <span className="font-bold underline">{sourceAccount.profile.handle}</span> into ANY industry.
              </p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-2 self-start md:self-auto font-semibold">
            <span className="text-blue-100">Source Theme:</span>
            <span className="text-white bg-blue-500/30 px-2 py-0.5 rounded">
              {sourceAccount.aestheticFingerprint.themeName}
            </span>
          </div>
        </div>
      </div>

      {/* Control Box: Pick or Type Niche (Blue & White) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
            1. Select Target Niche Archetype (or customize below)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PRESET_NICHES.map((preset) => {
              const isSelected = selectedNiche === preset.name && !customNiche;
              return (
                <button
                  key={preset.id}
                  type="button"
                  id={`preset-niche-${preset.id}`}
                  onClick={() => {
                    setSelectedNiche(preset.name);
                    setCustomNiche("");
                    setTargetAudience(preset.audience);
                    setToneModifier(preset.tone);
                  }}
                  className={`p-3 rounded-xl text-left border text-xs transition-all cursor-pointer ${
                    isSelected
                      ? "bg-blue-50 border-blue-600 text-slate-900 font-bold shadow-xs ring-2 ring-blue-600/20"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div className="font-bold text-slate-900 mb-0.5 truncate">{preset.name}</div>
                  <div className="text-[10px] text-slate-500 line-clamp-1">{preset.audience}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Niche & Audience Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">Custom Specific Niche</label>
            <input
              type="text"
              id="input-custom-niche"
              value={customNiche}
              onChange={(e) => setCustomNiche(e.target.value)}
              placeholder="e.g. Specialty Matcha Bar & Ceramic Studio"
              className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:outline-none focus:bg-white"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">Target Audience Demographics</label>
            <input
              type="text"
              id="input-target-audience"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g. Health-conscious urban professionals"
              className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:outline-none focus:bg-white"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">Voice & Tone Calibration</label>
            <input
              type="text"
              id="input-tone-modifier"
              value={toneModifier}
              onChange={(e) => setToneModifier(e.target.value)}
              placeholder="e.g. High-authority, clean, punchy"
              className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:outline-none focus:bg-white"
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            id="btn-trigger-transpose"
            onClick={() => handleTranspose()}
            disabled={isTransposing}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50"
          >
            {isTransposing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Transposing Aesthetic DNA...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Transpose Pattern to "{activeNicheName}"</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Transposed Results Display */}
      {transposedResult && (
        <div className="flex flex-col gap-6 mt-2">
          {/* Transposed DNA Summary Card */}
          <div className="bg-white border border-blue-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600 animate-pulse" />
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Transposed Niche: {transposedResult.targetNiche}
                </h3>
              </div>
              <p className="text-xs text-slate-600">{transposedResult.nicheAesthetic.visualVibe}</p>
            </div>

            {/* Transposed Palette */}
            <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold uppercase mr-1">Palette:</span>
              <div className="flex items-center gap-1.5">
                {transposedResult.nicheAesthetic.colorPalette.map((hex, i) => (
                  <div
                    key={i}
                    className="h-6 w-6 rounded-md border border-slate-300"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Transposed Hook Formulas */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 mb-3">
              <Flame className="h-4 w-4" />
              <span>Transposed Viral Hook Formulas for {transposedResult.targetNiche}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {transposedResult.nicheHookFormulas.map((hook, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 leading-snug"
                >
                  "{hook}"
                </div>
              ))}
            </div>
          </div>

          {/* Transposed Multi-Format Posts */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-blue-600" />
                <span>Generated Transposed Campaign Assets (3 Formats)</span>
              </h3>
              <span className="text-xs text-slate-500">Ready to schedule or publish</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {transposedResult.transposedPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        {post.type}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 font-medium">{post.scheduledTime}</span>
                    </div>

                    <h4 className="text-sm font-extrabold text-slate-900 line-clamp-1">{post.title}</h4>

                    {/* Media Render Preview */}
                    <div className="w-full">
                      {post.type === "carousel" && post.slides ? (
                        <CarouselSlideViewer
                          slides={post.slides}
                          title={post.title}
                          defaultAccentColor={transposedResult.nicheAesthetic.colorPalette[1] || "#2563EB"}
                          compact
                        />
                      ) : post.type === "video" ? (
                        <VideoReelPlayer
                          title={post.title}
                          hookText={post.hookText}
                          videoDuration={post.videoDuration}
                          soundTrack={post.soundTrack}
                          storyboard={post.storyboard}
                          compact
                        />
                      ) : (
                        <div className="aspect-[4/5] w-full rounded-xl bg-slate-900 p-6 flex flex-col justify-between border border-slate-800 text-white">
                          <span className="text-[10px] font-bold text-blue-400 uppercase">PHOTO POST</span>
                          <p className="text-sm font-bold">"{post.caption.slice(0, 100)}..."</p>
                          <span className="text-[10px] text-slate-400">{transposedResult.targetNiche}</span>
                        </div>
                      )}
                    </div>

                    {/* Caption Preview */}
                    <p className="text-xs text-slate-700 line-clamp-3 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      {post.caption}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => copyCaption(post)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
                    >
                      {copiedId === post.id ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span className="text-emerald-600">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onAddPostToSchedule(post)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Queue</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onPublishPost(post)}
                      className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer shadow-xs"
                      title="Publish Now"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
