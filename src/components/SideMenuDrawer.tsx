import React, { useState } from "react";
import {
  X,
  Layers,
  Sliders,
  Film,
  Compass,
  Lightbulb,
  Zap,
  Calendar,
  Sparkles,
  Link,
  ArrowRight,
  Loader2,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Radio,
  Check,
  CheckCircle2,
  Clock,
  Send,
  Download,
  RotateCw,
  Activity,
  Palette,
  Eye,
} from "lucide-react";
import { MirroredAccount, PostItem, SocialPlatform } from "../types";
import { SAMPLE_PROFILES } from "../data/sampleProfiles";

interface SideMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: "mirror" | "dna" | "niche" | "ugc" | "ideas" | "autopilot" | "schedule";
  setActiveTab: (
    tab: "mirror" | "dna" | "niche" | "ugc" | "ideas" | "autopilot" | "schedule"
  ) => void;
  activeAccount: MirroredAccount;
  onSelectSample: (account: MirroredAccount) => void;
  onAnalyzeProfile: (url: string, platform: SocialPlatform, customNiche?: string) => void;
  isAnalyzing: boolean;
  autopilotActive: boolean;
  setAutopilotActive: (active: boolean) => void;
  countdown: number;
  intervalSeconds: number;
  setIntervalSeconds: (sec: number) => void;
  pendingPostsCount: number;
  publishedPostsCount: number;
  totalPostsCount: number;
  onTriggerInstantPublish: () => void;
  onExportJSON: () => void;
}

export const SideMenuDrawer: React.FC<SideMenuDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  activeAccount,
  onSelectSample,
  onAnalyzeProfile,
  isAnalyzing,
  autopilotActive,
  setAutopilotActive,
  countdown,
  intervalSeconds,
  setIntervalSeconds,
  pendingPostsCount,
  publishedPostsCount,
  totalPostsCount,
  onTriggerInstantPublish,
  onExportJSON,
}) => {
  const [inputUrl, setInputUrl] = useState<string>("https://instagram.com/alexvance_growth");
  const [platform, setPlatform] = useState<SocialPlatform>("instagram");
  const [customNiche, setCustomNiche] = useState<string>("");
  const [showClonerForm, setShowClonerForm] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleClonerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    onAnalyzeProfile(inputUrl.trim(), platform, customNiche.trim() || undefined);
    onClose();
  };

  const navItems = [
    {
      id: "mirror",
      label: "Feed Mirror",
      desc: "Visual aesthetic & multi-format feed grid",
      icon: Layers,
    },
    {
      id: "dna",
      label: "Pattern DNA",
      desc: "Hook formulas, color theory & psychological hooks",
      icon: Sliders,
    },
    {
      id: "ugc",
      label: "AI Video & UGC",
      desc: "Veo 3.1 & Sora cinematic UGC avatar mirror",
      icon: Film,
    },
    {
      id: "niche",
      label: "Niche Transposer",
      desc: "Transmute 1 account format into any new industry",
      icon: Compass,
    },
    {
      id: "ideas",
      label: "Idea Engine",
      desc: "Instant viral hooks, slides & content angles",
      icon: Lightbulb,
    },
    {
      id: "autopilot",
      label: "Autopilot Studio",
      desc: "Autonomous queue dispatcher & multi-day batches",
      icon: Zap,
    },
    {
      id: "schedule",
      label: "Schedule Calendar",
      desc: "Planned queue timeline & published logs",
      icon: Calendar,
    },
  ] as const;

  const platformsList: { id: SocialPlatform; name: string; icon: any }[] = [
    { id: "instagram", name: "Instagram", icon: Instagram },
    { id: "tiktok", name: "TikTok", icon: Radio },
    { id: "twitter", name: "X", icon: Twitter },
    { id: "linkedin", name: "LinkedIn", icon: Linkedin },
    { id: "youtube", name: "Shorts", icon: Youtube },
  ];

  return (
    <div className="fixed inset-0 z-50 flex animate-fade-in">
      {/* Dimmed backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out Menu Panel */}
      <aside
        id="side-sandwich-drawer-panel"
        className="relative z-50 w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-r border-slate-200 transition-transform duration-300 ease-in-out overflow-hidden"
      >
        {/* Drawer Header */}
        <div className="bg-slate-900 px-5 py-4 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-md shadow-blue-500/30">
              <Zap className="h-4 w-4 fill-white" />
            </div>
            <div>
              <div className="text-sm font-black tracking-tight text-white flex items-center gap-1.5">
                <span>SocialReplica AI</span>
                <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  OPTIONS
                </span>
              </div>
              <p className="text-[11px] text-slate-400">All tools, navigation & autopilot settings</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Options Body */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-6 no-scrollbar">
          {/* SECTION 1: WORKSPACE NAVIGATION (All View Options) */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Workspace Views & Tools
              </span>
              <span className="text-[10px] text-blue-600 font-bold">7 Modules</span>
            </div>

            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`side-nav-${item.id}`}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      onClose();
                    }}
                    className={`flex items-start gap-3 p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                      isActive
                        ? "bg-blue-50 border border-blue-600/30 text-slate-900 shadow-2xs ring-1 ring-blue-500/10"
                        : "hover:bg-slate-50 border border-transparent text-slate-700"
                    }`}
                  >
                    <div
                      className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isActive
                          ? "bg-blue-600 text-white shadow-xs"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-black truncate ${
                            isActive ? "text-blue-700" : "text-slate-900"
                          }`}
                        >
                          {item.label}
                        </span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* SECTION 2: AUTOPILOT ENGINE & AUTO-POST CONTROLS */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-blue-600" />
                <span className="text-xs font-black text-slate-900">Autopilot Scheduler</span>
              </div>

              {/* Master Toggle */}
              <button
                type="button"
                id="drawer-autopilot-master-toggle"
                onClick={() => setAutopilotActive(!autopilotActive)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                  autopilotActive ? "bg-blue-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                    autopilotActive ? "translate-x-4.5" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Status & Countdown */}
            <div className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-slate-200 text-xs">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    autopilotActive ? "bg-emerald-500 animate-ping" : "bg-slate-400"
                  }`}
                />
                <span className="font-bold text-slate-800">
                  {autopilotActive ? "Live Auto-Publisher Active" : "Scheduler Paused"}
                </span>
              </div>

              {autopilotActive && pendingPostsCount > 0 ? (
                <div className="font-mono text-blue-700 font-extrabold text-[11px] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  00:{countdown.toString().padStart(2, "0")}s
                </div>
              ) : (
                <span className="text-[11px] text-slate-400">Idle</span>
              )}
            </div>

            {/* Interval Speed */}
            <div className="flex items-center justify-between text-xs">
              <span className="text-[11px] font-semibold text-slate-600">Dispatch Cadence:</span>
              <div className="flex items-center gap-1">
                {[
                  { sec: 5, label: "5s" },
                  { sec: 15, label: "15s" },
                  { sec: 30, label: "30s" },
                  { sec: 60, label: "60s" },
                ].map((opt) => (
                  <button
                    key={opt.sec}
                    type="button"
                    onClick={() => setIntervalSeconds(opt.sec)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-all ${
                      intervalSeconds === opt.sec
                        ? "bg-blue-600 text-white shadow-2xs"
                        : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Queue Counts & Instant Trigger */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="bg-white p-2 rounded-xl border border-slate-200 text-center">
                <div className="text-xs font-black text-blue-600">{pendingPostsCount}</div>
                <div className="text-[10px] text-slate-500 font-medium">Queued Posts</div>
              </div>
              <div className="bg-white p-2 rounded-xl border border-slate-200 text-center">
                <div className="text-xs font-black text-emerald-600">{publishedPostsCount}</div>
                <div className="text-[10px] text-slate-500 font-medium">Auto-Published</div>
              </div>
            </div>

            <button
              type="button"
              id="drawer-instant-publish-btn"
              onClick={onTriggerInstantPublish}
              disabled={pendingPostsCount === 0}
              className="w-full flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2 rounded-xl transition-all cursor-pointer disabled:opacity-50 shadow-xs"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Publish Next Now</span>
            </button>
          </div>

          {/* SECTION 3: PROFILE CLONER & PRESET ACCOUNTS */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Aesthetic Profile Blueprint
              </span>
              <button
                type="button"
                onClick={() => setShowClonerForm(!showClonerForm)}
                className="text-[11px] text-blue-600 font-bold hover:underline cursor-pointer"
              >
                {showClonerForm ? "View Presets" : "+ Clone Custom URL"}
              </button>
            </div>

            {/* Active Account Pill */}
            <div className="bg-white p-3 rounded-2xl border border-slate-200 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div
                  className={`h-8 w-8 rounded-full bg-gradient-to-tr ${
                    activeAccount.profile.avatarPlaceholderBg || "from-blue-600 to-indigo-600"
                  } flex items-center justify-center text-white font-black text-xs`}
                >
                  {activeAccount.profile.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="font-extrabold text-xs text-slate-900">
                    {activeAccount.profile.name}
                  </div>
                  <div className="text-[10px] font-mono text-blue-600 font-bold">
                    {activeAccount.profile.handle}
                  </div>
                </div>
              </div>

              <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                {activeAccount.aestheticFingerprint.themeName.split(" ")[0]}
              </span>
            </div>

            {/* Preset Accounts List OR Ingestion Form */}
            {!showClonerForm ? (
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-semibold text-slate-500">Quick Switch Presets:</span>
                <div className="grid grid-cols-1 gap-1.5">
                  {SAMPLE_PROFILES.map((sample) => {
                    const isSelected = activeAccount.id === sample.id;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => {
                          onSelectSample(sample);
                          onClose();
                        }}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? "bg-blue-50 border-blue-500 shadow-2xs"
                            : "bg-slate-50/70 border-slate-200 hover:bg-white hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`h-6 w-6 rounded-full bg-gradient-to-tr ${sample.profile.avatarPlaceholderBg} flex items-center justify-center text-white font-black text-[9px]`}
                          >
                            {sample.profile.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-xs text-slate-900">
                              {sample.profile.name}
                            </div>
                            <div className="text-[10px] text-slate-500">
                              {sample.profile.handle} • {sample.aestheticFingerprint.themeName}
                            </div>
                          </div>
                        </div>

                        {isSelected && <Check className="h-4 w-4 text-blue-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Custom Live URL Ingestion Form */
              <form
                onSubmit={handleClonerSubmit}
                className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex flex-col gap-2.5"
              >
                <span className="text-xs font-bold text-slate-800">Clone Any Social URL:</span>

                <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1">
                  {platformsList.map((p) => {
                    const Icon = p.icon;
                    const isSelected = platform === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPlatform(p.id)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? "bg-blue-600 text-white shadow-2xs"
                            : "bg-white text-slate-600 border border-slate-200"
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        <span>{p.name}</span>
                      </button>
                    );
                  })}
                </div>

                <input
                  type="text"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="Profile URL or @handle..."
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />

                <input
                  type="text"
                  value={customNiche}
                  onChange={(e) => setCustomNiche(e.target.value)}
                  placeholder="Optional target niche (e.g. SaaS)"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />

                <button
                  type="submit"
                  disabled={isAnalyzing}
                  className="w-full flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2.5 rounded-xl shadow-xs transition-all cursor-pointer disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Extracting DNA...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Replicate & Ingest</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Drawer Footer with Export JSON & Version */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <button
            type="button"
            onClick={() => {
              onExportJSON();
              onClose();
            }}
            className="flex items-center gap-1.5 text-blue-600 font-bold hover:text-blue-700 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Queue (.JSON)</span>
          </button>

          <span className="text-[10px] font-mono text-slate-400">v2.4 Autonomous Engine</span>
        </div>
      </aside>
    </div>
  );
};
