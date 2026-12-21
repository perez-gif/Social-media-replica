import React, { useState } from "react";
import {
  Wand2,
  Sparkles,
  Layers,
  Video,
  ArrowRight,
  Flame,
  Loader2,
  Plus,
  RefreshCw,
  Send,
  CheckCircle2,
} from "lucide-react";
import { BrainstormIdea, MirroredAccount, PostItem } from "../types";

interface IdeaGeneratorProps {
  account: MirroredAccount;
  onAddPostToSchedule: (post: PostItem) => void;
  onPublishPost: (post: PostItem) => void;
}

export const IdeaGenerator: React.FC<IdeaGeneratorProps> = ({
  account,
  onAddPostToSchedule,
  onPublishPost,
}) => {
  const [ideas, setIdeas] = useState<BrainstormIdea[]>([]);
  const [isBrainstorming, setIsBrainstorming] = useState<boolean>(false);
  const [generatingPostId, setGeneratingPostId] = useState<string | null>(null);
  const [nicheInput, setNicheInput] = useState<string>(account.profile.category || "General");

  const generateIdeas = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsBrainstorming(true);
    try {
      const response = await fetch("/api/gemini/brainstorm-ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileData: {
            handle: account.profile.handle,
            bio: account.profile.bio,
            category: account.profile.category,
            patternDNA: account.patternDNA,
            aestheticFingerprint: account.aestheticFingerprint,
          },
          niche: nicheInput,
          count: 6,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to brainstorm ideas");
      }

      const data = await response.json();
      setIdeas(data.ideas || []);
    } catch (err) {
      console.error("Brainstorm error:", err);
    } finally {
      setIsBrainstorming(false);
    }
  };

  const handleTurnIdeaIntoPost = async (idea: BrainstormIdea) => {
    setGeneratingPostId(idea.id);
    try {
      const response = await fetch("/api/gemini/generate-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: idea.hook,
          format: idea.format,
          niche: nicheInput,
          styleDNA: {
            theme: account.aestheticFingerprint.themeName,
            colorPalette: account.aestheticFingerprint.colorPalette,
            captionStructure: account.patternDNA.captionStructure,
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate post asset");
      }

      const postData: PostItem = await response.json();
      onAddPostToSchedule(postData);
    } catch (err) {
      console.error("Generate post error:", err);
    } finally {
      setGeneratingPostId(null);
    }
  };

  return (
    <div id="idea-generator-view" className="flex flex-col gap-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-2xl p-6 sm:p-7 text-white shadow-xl shadow-blue-500/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="h-11 w-11 rounded-xl bg-white/20 border border-white/30 backdrop-blur-md flex items-center justify-center text-white shadow-md">
              <Wand2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-tight">
                AI Feed-Driven Idea Engine
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 mt-0.5">
                Generates original, high-retention content ideas modeled directly on {account.profile.handle}'s winning DNA.
              </p>
            </div>
          </div>

          <form onSubmit={generateIdeas} className="flex items-center gap-2">
            <input
              type="text"
              id="brainstorm-niche-input"
              value={nicheInput}
              onChange={(e) => setNicheInput(e.target.value)}
              placeholder="Context or Niche..."
              className="bg-white/10 backdrop-blur-md border border-white/30 rounded-xl px-3.5 py-2 text-xs text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white w-44 sm:w-56"
            />
            <button
              type="submit"
              id="btn-brainstorm-ideas"
              disabled={isBrainstorming}
              className="flex items-center gap-1.5 bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs px-4 py-2 rounded-xl shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              {isBrainstorming ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              )}
              <span>Brainstorm</span>
            </button>
          </form>
        </div>
      </div>

      {/* Initial Call-to-Action if no ideas generated yet */}
      {ideas.length === 0 && !isBrainstorming && (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-4 shadow-sm">
          <div className="h-16 w-16 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
            <Sparkles className="h-8 w-8" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-1">Generate High-Probability Viral Concepts</h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Our AI extracts underlying psychological tension formulas from the mirrored feed and produces fresh angles for your brand.
            </p>
          </div>
          <button
            type="button"
            onClick={() => generateIdeas()}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Generate 6 Fresh Ideas Now</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Loading state */}
      {isBrainstorming && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5 h-56 flex flex-col justify-between">
              <div className="h-4 bg-slate-100 rounded w-1/3" />
              <div className="h-8 bg-slate-100 rounded w-full" />
              <div className="h-12 bg-slate-100 rounded w-full" />
              <div className="h-8 bg-slate-100 rounded w-1/2" />
            </div>
          ))}
        </div>
      )}

      {/* Ideas Grid */}
      {ideas.length > 0 && !isBrainstorming && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ideas.map((idea) => {
            const isGeneratingThis = generatingPostId === idea.id;
            return (
              <div
                key={idea.id}
                id={`idea-card-${idea.id}`}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between gap-4 group"
              >
                <div className="flex flex-col gap-3">
                  {/* Pillar & Format Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full">
                      {idea.pillar}
                    </span>
                    <div className="flex items-center gap-1 text-xs">
                      <Flame className="h-3.5 w-3.5 text-orange-500" />
                      <span className="font-bold text-orange-600">{idea.estimatedVirality} Score</span>
                    </div>
                  </div>

                  {/* Hook Title */}
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                    "{idea.hook}"
                  </h3>

                  {/* Angle & Strategy */}
                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="font-bold text-blue-600 block mb-0.5">Strategic Angle:</span>
                    {idea.angle}
                  </p>

                  {/* Format & Sound Specs */}
                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1 font-semibold text-slate-700">
                      {idea.format === "carousel" ? (
                        <>
                          <Layers className="h-3.5 w-3.5 text-blue-600" />
                          <span>5-Slide Carousel</span>
                        </>
                      ) : (
                        <>
                          <Video className="h-3.5 w-3.5 text-sky-600" />
                          <span>Short-Form Video Reel</span>
                        </>
                      )}
                    </span>
                    {idea.recommendedSound && (
                      <span className="truncate max-w-[140px] text-slate-400">{idea.recommendedSound}</span>
                    )}
                  </div>
                </div>

                {/* Action: Turn idea into ready-to-publish Asset */}
                <button
                  type="button"
                  id={`btn-build-asset-${idea.id}`}
                  onClick={() => handleTurnIdeaIntoPost(idea)}
                  disabled={isGeneratingThis}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-xs shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isGeneratingThis ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Generating Full Media & Captions...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Build & Queue Full Post</span>
                      <ArrowRight className="h-3 w-3" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
