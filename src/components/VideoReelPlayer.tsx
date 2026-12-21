import React, { useState, useEffect } from "react";
import { Play, Pause, Music, Sparkles, Volume2, Clock, Video, ListOrdered } from "lucide-react";
import { VideoStoryboardScene } from "../types";

interface VideoReelPlayerProps {
  title: string;
  hookText?: string;
  videoDuration?: string;
  soundTrack?: string;
  storyboard?: VideoStoryboardScene[];
  imagePrompt?: string;
  compact?: boolean;
  className?: string;
}

export const VideoReelPlayer: React.FC<VideoReelPlayerProps> = ({
  title,
  hookText,
  videoDuration = "0:28",
  soundTrack = "Trending Lo-Fi Beat (128 BPM)",
  storyboard = [],
  imagePrompt,
  compact = false,
  className = "",
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // Simulated reel video playback loop
  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + 3.5;
          if (next >= 100) {
            return 0;
          }
          // Update active storyboard scene according to progress
          if (storyboard.length > 0) {
            const sceneIdx = Math.min(
              storyboard.length - 1,
              Math.floor((next / 100) * storyboard.length)
            );
            setActiveSceneIndex(sceneIdx);
          }
          return next;
        });
      }, 300);
    }
    return () => clearInterval(interval);
  }, [isPlaying, storyboard.length]);

  const currentScene = storyboard[activeSceneIndex] || storyboard[0];

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {/* 9:16 Vertical Reel Player Container */}
      <div
        id="video-reel-canvas"
        className={`relative w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl transition-all select-none group ${
          compact ? "aspect-[9/14] p-4" : "aspect-[9/16] sm:aspect-[9/14] p-5 sm:p-6"
        }`}
        style={{
          background: "linear-gradient(180deg, #090e17 0%, #030712 50%, #080d1a 100%)",
        }}
      >
        {/* Ambient video glow in background */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80 z-10 pointer-events-none" />
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 right-0 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Top Header inside Reel */}
        <div className="relative z-20 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full text-[11px] font-semibold text-white">
            <Video className="h-3 w-3 text-red-400 animate-pulse" />
            <span>REEL PREVIEW</span>
          </div>

          <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full text-[11px] font-mono text-slate-300">
            <Clock className="h-3 w-3 text-slate-400" />
            <span>{videoDuration}</span>
          </div>
        </div>

        {/* Center Animated Hook & Play Trigger */}
        <div className="relative z-20 h-[calc(100%-7rem)] flex flex-col items-center justify-center text-center px-2">
          {/* Animated Hook Pill */}
          {hookText && (
            <div className="mb-4 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-extrabold text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-lg shadow-orange-500/30 uppercase tracking-wide animate-bounce">
              {hookText}
            </div>
          )}

          {/* Active Storyboard Scene Caption Box */}
          {currentScene ? (
            <div className="bg-black/75 backdrop-blur-lg border border-white/15 rounded-xl p-4 max-w-xs shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-between gap-2 mb-1.5 text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                <span>SCENE {activeSceneIndex + 1}/{storyboard.length}</span>
                <span className="font-mono text-slate-400">{currentScene.timestamp}</span>
              </div>
              <p className="text-white text-xs sm:text-sm font-semibold leading-snug mb-2">
                "{currentScene.audioScript}"
              </p>
              <div className="text-[11px] text-slate-400 flex items-start gap-1 text-left bg-slate-900/60 p-1.5 rounded-lg border border-slate-800">
                <Sparkles className="h-3 w-3 text-amber-400 shrink-0 mt-0.5" />
                <span className="line-clamp-2">{currentScene.action}</span>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h4 className="text-white font-bold text-base mb-1">{title}</h4>
              <p className="text-xs text-slate-400">Tap play to simulate the reel storyboard</p>
            </div>
          )}

          {/* Central Play/Pause Button */}
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="mt-4 h-12 w-12 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-xl shadow-indigo-600/40 transition-transform hover:scale-110 cursor-pointer"
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
          </button>
        </div>

        {/* Bottom Audio Bar & Timeline */}
        <div className="relative z-20 flex flex-col gap-2">
          {/* Audio Tag */}
          <div className="flex items-center justify-between text-[11px] bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg text-slate-300">
            <div className="flex items-center gap-1.5 truncate">
              <Music className="h-3.5 w-3.5 text-indigo-400 animate-spin" />
              <span className="truncate max-w-[160px] font-medium">{soundTrack}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[10px] text-emerald-400 font-semibold">Audio Sync</span>
            </div>
          </div>

          {/* Progress Timeline Scrubber */}
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Storyboard Step Breakdown Accordion / List */}
      {storyboard.length > 0 && (
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300 px-1">
            <span className="flex items-center gap-1.5">
              <ListOrdered className="h-3.5 w-3.5 text-indigo-400" />
              <span>Storyboard Script Breakdown ({storyboard.length} scenes)</span>
            </span>
          </div>

          <div className="flex flex-col gap-1.5 max-h-40 overflow-y-auto no-scrollbar pr-1">
            {storyboard.map((scene, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setActiveSceneIndex(idx);
                  setProgress((idx / storyboard.length) * 100);
                }}
                className={`text-left p-2 rounded-lg border text-xs transition-all ${
                  idx === activeSceneIndex
                    ? "bg-indigo-950/70 border-indigo-500/50 text-white"
                    : "bg-slate-900/50 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-900"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-indigo-300 mb-0.5">
                  <span className="font-semibold">Scene {idx + 1}</span>
                  <span>{scene.timestamp}</span>
                </div>
                <div className="text-xs font-medium text-slate-200 truncate mb-0.5">"{scene.audioScript}"</div>
                <div className="text-[10px] text-slate-400 truncate">{scene.action}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
