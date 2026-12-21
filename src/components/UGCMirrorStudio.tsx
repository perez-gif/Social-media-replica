import React, { useState, useEffect } from "react";
import {
  Video,
  Sparkles,
  UserCheck,
  Zap,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  Send,
  Plus,
  Copy,
  Check,
  Loader2,
  ChevronRight,
  Layers,
  Camera,
  Mic,
  Sun,
  Shield,
  Film,
  Sparkle,
  Smartphone,
  Flame,
  Volume2,
} from "lucide-react";
import confetti from "canvas-confetti";
import { AIAvatarConfig, AIVideoModel, PostItem, UGCMirrorResult } from "../types";
import { AI_VIDEO_MODELS, PRESET_AVATARS } from "../data/aiVideoModels";

interface UGCMirrorStudioProps {
  onQueuePost: (post: PostItem) => void;
  onPublishPost: (post: PostItem) => void;
}

export const UGCMirrorStudio: React.FC<UGCMirrorStudioProps> = ({
  onQueuePost,
  onPublishPost,
}) => {
  const [selectedModel, setSelectedModel] = useState<AIVideoModel>("veo-3.1");
  const [selectedAvatar, setSelectedAvatar] = useState<AIAvatarConfig>(PRESET_AVATARS[0]);
  const [sourceUgcInput, setSourceUgcInput] = useState<string>("https://tiktok.com/@alex_tech_reviews/video/739182374");
  const [productTopicInput, setProductTopicInput] = useState<string>("Autonomous Social Media Scaling Platform");
  const [framingInput, setFramingInput] = useState<AIAvatarConfig["cameraFraming"]>("selfie_handheld");
  const [voiceToneInput, setVoiceToneInput] = useState<AIAvatarConfig["voiceTone"]>("casual_energetic");
  const [lightingInput, setLightingInput] = useState<AIAvatarConfig["lighting"]>("natural_window");
  const [nicheInput, setNicheInput] = useState<string>("SaaS & Creator Growth");

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [ugcResult, setUgcResult] = useState<UGCMirrorResult | null>(null);

  // Video playback simulation state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentSceneIndex, setCurrentSceneIndex] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);
  const [copiedCaption, setCopiedCaption] = useState<boolean>(false);

  // New Avatar modal / custom creator state
  const [isCustomizingAvatar, setIsCustomizingAvatar] = useState<boolean>(false);
  const [customAvatarName, setCustomAvatarName] = useState<string>("");
  const [customAvatarArchetype, setCustomAvatarArchetype] = useState<AIAvatarConfig["archetype"]>("ugc_creator");

  const activeModelInfo = AI_VIDEO_MODELS.find((m) => m.id === selectedModel) || AI_VIDEO_MODELS[0];

  // UGC Mirror Generation handler
  const handleGenerateUGCMirror = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsGenerating(true);
    try {
      const response = await fetch("/api/gemini/generate-ugc-mirror", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourceUgcUrlOrTopic: sourceUgcInput,
          productOrTopic: productTopicInput,
          targetModel: selectedModel,
          avatarConfig: selectedAvatar,
          cameraFraming: framingInput,
          voiceTone: voiceToneInput,
          niche: nicheInput,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate UGC Mirror");
      }

      const data: UGCMirrorResult = await response.json();
      setUgcResult(data);
      setCurrentSceneIndex(0);
      setProgress(0);
      setIsPlaying(true);

      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch (err) {
      console.error("UGC mirror error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Video player loop simulation
  useEffect(() => {
    let timer: any;
    if (isPlaying && ugcResult) {
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          const next = prev + 1.2;
          // 5 scenes: 0-20, 20-40, 40-60, 60-80, 80-100
          const sceneIdx = Math.min(4, Math.floor(next / 20));
          setCurrentSceneIndex(sceneIdx);
          return next;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPlaying, ugcResult]);

  const scenesArray = ugcResult
    ? [
        ugcResult.script.hookScene,
        ugcResult.script.problemScene,
        ugcResult.script.solutionScene,
        ugcResult.script.demoScene,
        ugcResult.script.ctaScene,
      ]
    : [];

  const currentScene = scenesArray[currentSceneIndex];

  // Convert UGC to queueable post
  const handleQueueThisUGC = () => {
    if (!ugcResult) return;
    const newPost: PostItem = {
      id: `ugc-post-${Date.now()}`,
      type: "video",
      title: `UGC: ${ugcResult.productOrTopic}`,
      badge: "AI UGC REEL",
      caption: ugcResult.fullCaption,
      hashtags: ugcResult.hashtags,
      scheduledTime: "Tomorrow at 11:30 AM",
      hookText: ugcResult.script.hookScene.overlayText,
      videoDuration: "0:30",
      soundTrack: ugcResult.soundRecommendation,
      videoModelUsed: selectedModel,
      avatarConfig: selectedAvatar,
      targetPlatforms: ["tiktok", "instagram", "youtube"],
      storyboard: scenesArray.map((s) => ({
        timestamp: s.timestamp,
        action: s.action,
        audioScript: s.dialogue,
        visualPrompt: s.visualPrompt,
        cameraMovement: s.cameraMovement,
      })),
      status: "scheduled",
    };

    onQueuePost(newPost);
  };

  const copyPrompt = () => {
    if (!ugcResult) return;
    navigator.clipboard.writeText(ugcResult.completePromptForModel);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const copyCaption = () => {
    if (!ugcResult) return;
    const text = `${ugcResult.fullCaption}\n\n${ugcResult.hashtags.join(" ")}`;
    navigator.clipboard.writeText(text);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  return (
    <div id="ugc-mirror-studio" className="flex flex-col gap-6">
      {/* Sleek Blue & White Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-2xl p-6 sm:p-8 text-white shadow-xl shadow-blue-500/10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-white/20 border border-white/30 backdrop-blur-md flex items-center justify-center text-white shrink-0 shadow-md">
              <Film className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                  AI Video Models & UGC Avatar Mirror Studio
                </h2>
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-white text-blue-700 tracking-wider shadow-sm">
                  8 AI MODELS LOADED
                </span>
              </div>
              <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-2xl leading-relaxed">
                Mirror any viral UGC TikTok/Reels pattern, craft talking-head AI avatars, and generate production-ready video scripts rendered for Veo 3.1, Sora 2, Kling 1.5 & Runway.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-xl text-xs font-semibold self-stretch sm:self-auto justify-center">
            <span className="text-blue-100">Active Pipeline:</span>
            <span className="font-bold text-white bg-blue-500/40 px-2 py-0.5 rounded">
              {activeModelInfo.name}
            </span>
          </div>
        </div>
      </div>

      {/* 1. AI Video Models Selector Grid (Clean Blue & White) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Video className="h-4 w-4 text-blue-600" />
            <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
              1. Select AI Video Generation Model Engine
            </h3>
          </div>
          <span className="text-xs text-blue-600 font-bold">
            Real-time Prompt Optimization
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {AI_VIDEO_MODELS.map((model) => {
            const isSelected = selectedModel === model.id;
            return (
              <button
                key={model.id}
                type="button"
                id={`model-select-${model.id}`}
                onClick={() => setSelectedModel(model.id)}
                className={`p-3 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? "bg-blue-50 border-blue-600 text-slate-900 shadow-sm ring-2 ring-blue-600/20"
                    : "bg-slate-50/70 border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                      isSelected
                        ? "bg-blue-600 text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {model.badge.split(" ")[0]}
                  </span>
                  <span className="text-[10px] font-bold text-slate-500">
                    {model.maxDuration}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {model.name}
                  </div>
                  <div className="text-[10px] text-slate-500 line-clamp-1">
                    {model.provider}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Model Capability Bar */}
        <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-blue-900">{activeModelInfo.name}:</span>
            <span className="text-slate-600">{activeModelInfo.description}</span>
          </div>
          <div className="flex items-center gap-3 font-semibold text-blue-700 shrink-0">
            <span>Fidelity: {activeModelInfo.qualityScore}</span>
            <span>•</span>
            <span>Best for: {activeModelInfo.bestFor}</span>
          </div>
        </div>
      </div>

      {/* 2. Avatar Creator & UGC Persona Studio */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-blue-600" />
            <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
              2. Select or Configure AI UGC Avatar Persona
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            Photorealistic Face & Voice Sync
          </span>
        </div>

        {/* Avatar Preset Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {PRESET_AVATARS.map((avatar) => {
            const isSelected = selectedAvatar.id === avatar.id;
            return (
              <button
                key={avatar.id}
                type="button"
                id={`avatar-card-${avatar.id}`}
                onClick={() => {
                  setSelectedAvatar(avatar);
                  setFramingInput(avatar.cameraFraming);
                  setVoiceToneInput(avatar.voiceTone);
                  setLightingInput(avatar.lighting);
                }}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                  isSelected
                    ? "bg-blue-50/80 border-blue-600 shadow-sm ring-2 ring-blue-600/20"
                    : "bg-slate-50/60 border-slate-200 hover:border-blue-300 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`h-9 w-9 rounded-full bg-gradient-to-tr ${avatar.avatarAvatarGradient} flex items-center justify-center text-white font-black text-xs shadow-sm`}
                  >
                    {avatar.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">{avatar.name}</div>
                    <div className="text-[10px] text-blue-600 font-medium capitalize">
                      {avatar.archetype.replace("_", " ")}
                    </div>
                  </div>
                </div>
                <p className="text-[10px] text-slate-500 line-clamp-2 leading-tight">
                  {avatar.avatarDescription}
                </p>
              </button>
            );
          })}
        </div>

        {/* Framing & Tone Tuning Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Camera className="h-3.5 w-3.5 text-blue-600" />
              <span>Camera Framing Style</span>
            </label>
            <select
              value={framingInput}
              onChange={(e: any) => setFramingInput(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-semibold focus:ring-2 focus:ring-blue-600 focus:outline-none"
            >
              <option value="selfie_handheld">Handheld Selfie Video (Authentic POV)</option>
              <option value="studio_desk">Studio Desk Portrait (Crisp Bokeh)</option>
              <option value="lifestyle_walking">Lifestyle Walking Steadycam (High Motion)</option>
              <option value="mirror_selfie">Mirror Selfie Casual (Lifestyle UGC)</option>
              <option value="car_pov">Car Interior Vlog POV (Relatable Conversational)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Mic className="h-3.5 w-3.5 text-blue-600" />
              <span>Voice Pacing & Tone</span>
            </label>
            <select
              value={voiceToneInput}
              onChange={(e: any) => setVoiceToneInput(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-semibold focus:ring-2 focus:ring-blue-600 focus:outline-none"
            >
              <option value="casual_energetic">Casual Energetic (Fast TikTok Pace)</option>
              <option value="authoritative_expert">Authoritative Founder / Specialist</option>
              <option value="relatable_friend">Relatable Best Friend (Advice tone)</option>
              <option value="calm_luxurious">Calm & Luxurious (High-end Brand)</option>
              <option value="fast_paced_hype">Fast-Paced Hype (High Energy Interrupt)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Sun className="h-3.5 w-3.5 text-blue-600" />
              <span>Lighting & Atmosphere</span>
            </label>
            <select
              value={lightingInput}
              onChange={(e: any) => setLightingInput(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-semibold focus:ring-2 focus:ring-blue-600 focus:outline-none"
            >
              <option value="natural_window">Natural Window Daylight (Organic)</option>
              <option value="golden_hour">Golden Hour Warm Glow (Sunset)</option>
              <option value="ring_light">Studio Soft Ring Light (Clean Makeup/Tech)</option>
              <option value="moody_ambient">Moody Ambient Cinema (Dark Mode Studio)</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3. UGC Mirror Inputs & Action */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-blue-600" />
            <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
              3. Ingest Source UGC & Replicate Pattern
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            Reverse-engineers hook, agitation & conversion loop
          </span>
        </div>

        <form onSubmit={handleGenerateUGCMirror} className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">
              Source UGC TikTok / Reel Link or Viral Concept
            </label>
            <input
              type="text"
              id="input-source-ugc-link"
              value={sourceUgcInput}
              onChange={(e) => setSourceUgcInput(e.target.value)}
              placeholder="e.g. https://tiktok.com/@creator/video/123 or 'Viral 3-Second Problem Hook'"
              className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div className="md:col-span-4 flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">
              Target Product / Brand / Focus Topic
            </label>
            <input
              type="text"
              id="input-ugc-product-topic"
              value={productTopicInput}
              onChange={(e) => setProductTopicInput(e.target.value)}
              placeholder="e.g. Smart AI Growth Platform or Ergonomic Coffee Tumbler"
              className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium placeholder-slate-400 focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2 flex items-end">
            <button
              type="submit"
              id="btn-trigger-ugc-mirror"
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50 h-[38px]"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Synthesizing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Mirror UGC</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* 4. Interactive Simulated 9:16 UGC Video Player & Breakdown Output */}
      {ugcResult && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Vertical 9:16 Interactive Video Player Preview (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 shadow-2xl flex flex-col items-center">
              {/* Smartphone Frame */}
              <div className="relative w-full max-w-[320px] aspect-[9/16] rounded-2xl overflow-hidden bg-slate-950 border-2 border-slate-800 flex flex-col justify-between p-4 shadow-inner">
                {/* Background Simulation Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${selectedAvatar.avatarAvatarGradient} opacity-30 blur-2xl`}
                />

                {/* Top Overlay: Model & UGC Badge */}
                <div className="relative z-10 flex items-center justify-between text-white text-[11px] font-bold">
                  <span className="bg-blue-600/80 backdrop-blur-md px-2.5 py-0.5 rounded-full uppercase tracking-wider text-[9px] shadow-sm">
                    {activeModelInfo.name}
                  </span>
                  <span className="bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-md text-[10px] font-mono">
                    0:{Math.floor((progress / 100) * 30).toString().padStart(2, "0")} / 0:30
                  </span>
                </div>

                {/* Center Visual: Avatar Presence & Animated Sound Wave */}
                <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center gap-3">
                  <div
                    className={`h-24 w-24 rounded-full bg-gradient-to-tr ${selectedAvatar.avatarAvatarGradient} border-4 border-white/40 shadow-2xl flex items-center justify-center text-white text-2xl font-black ${
                      isPlaying ? "animate-pulse scale-105" : ""
                    } transition-all duration-300`}
                  >
                    {selectedAvatar.name.slice(0, 2).toUpperCase()}
                  </div>

                  {/* Hook Text Overlay Badge */}
                  {currentScene && (
                    <div className="bg-black/80 backdrop-blur-md border border-white/20 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-xl shadow-lg uppercase tracking-wide animate-bounce">
                      {currentScene.overlayText}
                    </div>
                  )}

                  {/* Live Subtitle dialogue */}
                  {currentScene && (
                    <p className="text-white text-xs font-semibold bg-black/70 backdrop-blur-md px-3 py-2 rounded-xl max-w-[260px] leading-snug drop-shadow-md border border-white/10">
                      "{currentScene.dialogue}"
                    </p>
                  )}
                </div>

                {/* Bottom Overlay: Audio Bar & Play Controls */}
                <div className="relative z-10 flex flex-col gap-2">
                  {/* Progress Bar */}
                  <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-500 h-full transition-all duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-white text-xs">
                    <div className="flex items-center gap-1.5 truncate max-w-[170px]">
                      <Volume2 className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                      <span className="text-[10px] text-slate-300 truncate">
                        {ugcResult.soundRecommendation.slice(0, 30)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setProgress(0);
                          setCurrentSceneIndex(0);
                          setIsPlaying(true);
                        }}
                        className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
                        title="Restart"
                      >
                        <RotateCcw className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="p-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-md cursor-pointer"
                      >
                        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-white" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Actions */}
              <div className="flex items-center gap-2 w-full mt-4 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={handleQueueThisUGC}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Queue to Autopilot</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleQueueThisUGC();
                    const p: PostItem = {
                      id: `ugc-pub-${Date.now()}`,
                      type: "video",
                      title: `UGC: ${ugcResult.productOrTopic}`,
                      caption: ugcResult.fullCaption,
                      hashtags: ugcResult.hashtags,
                      status: "published",
                    };
                    onPublishPost(p);
                  }}
                  className="flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all cursor-pointer"
                  title="Publish Instantly"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Publish</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: 5-Scene UGC Script Breakdown & AI Model Video Prompt (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Master AI Video Model Prompt Box */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-wider">
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  <span>Model Generation Prompt ({activeModelInfo.name})</span>
                </div>
                <button
                  type="button"
                  onClick={copyPrompt}
                  className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200"
                >
                  {copiedPrompt ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" />
                      <span className="text-emerald-600">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Model Prompt</span>
                    </>
                  )}
                </button>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-700 font-mono leading-relaxed">
                {ugcResult.completePromptForModel}
              </div>
            </div>

            {/* 5-Scene Script Timeline */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  5-Scene Viral UGC Script & Visual Prompts
                </span>
                <span className="text-[11px] text-blue-600 font-semibold">
                  Pacing: {ugcResult.pacing}
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {scenesArray.map((scene, idx) => {
                  const isActive = currentSceneIndex === idx;
                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        setCurrentSceneIndex(idx);
                        setProgress(idx * 20 + 2);
                      }}
                      className={`p-3.5 rounded-xl border text-xs transition-all cursor-pointer flex flex-col gap-1.5 ${
                        isActive
                          ? "bg-blue-50/90 border-blue-600 shadow-sm ring-1 ring-blue-600/30"
                          : "bg-slate-50/70 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-black text-[10px] uppercase px-2 py-0.5 rounded ${
                              isActive
                                ? "bg-blue-600 text-white"
                                : "bg-slate-200 text-slate-700"
                            }`}
                          >
                            {scene.sceneName}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500">
                            {scene.timestamp}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold text-blue-600">
                          {scene.cameraMovement}
                        </span>
                      </div>

                      <div className="text-slate-800 font-bold text-xs pl-1 border-l-2 border-blue-500">
                        "{scene.dialogue}"
                      </div>

                      <div className="text-[11px] text-slate-500 pl-1 leading-snug">
                        <span className="font-semibold text-slate-600">Visual: </span>
                        {scene.visualPrompt}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Formatted Social Caption & Hashtags */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Ready Cross-Platform Caption & Tags
                </span>
                <button
                  type="button"
                  onClick={copyCaption}
                  className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200"
                >
                  {copiedCaption ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" />
                      <span className="text-emerald-600">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Caption</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-700 whitespace-pre-line leading-relaxed font-sans">
                {ugcResult.fullCaption}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {ugcResult.hashtags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
