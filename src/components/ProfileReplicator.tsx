import React, { useState } from "react";
import {
  Link,
  Sparkles,
  ArrowRight,
  Loader2,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Radio,
  CheckCircle2,
  ChevronDown,
  Layers,
  Zap,
} from "lucide-react";
import { MirroredAccount, SocialPlatform } from "../types";
import { SAMPLE_PROFILES } from "../data/sampleProfiles";

interface ProfileReplicatorProps {
  onAnalyze: (url: string, platform: SocialPlatform, customNiche?: string) => void;
  onSelectSample: (account: MirroredAccount) => void;
  isAnalyzing: boolean;
  activeAccount: MirroredAccount;
}

export const ProfileReplicator: React.FC<ProfileReplicatorProps> = ({
  onAnalyze,
  onSelectSample,
  isAnalyzing,
  activeAccount,
}) => {
  const [inputUrl, setInputUrl] = useState<string>("https://instagram.com/alexvance_growth");
  const [platform, setPlatform] = useState<SocialPlatform>("instagram");
  const [customNiche, setCustomNiche] = useState<string>("");
  const [showSamplesDropdown, setShowSamplesDropdown] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    onAnalyze(inputUrl.trim(), platform, customNiche.trim() || undefined);
  };

  const platformsList: { id: SocialPlatform; name: string; icon: any }[] = [
    { id: "instagram", name: "Instagram", icon: Instagram },
    { id: "tiktok", name: "TikTok", icon: Radio },
    { id: "twitter", name: "X / Twitter", icon: Twitter },
    { id: "linkedin", name: "LinkedIn", icon: Linkedin },
    { id: "youtube", name: "YouTube Shorts", icon: Youtube },
  ];

  return (
    <div id="profile-replicator-widget" className="flex flex-col gap-4">
      {/* Primary Ingestion Card (Blue & White Theme) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900">
              Live Profile Ingestion & Real-Time Aesthetic Cloner
            </h2>
          </div>

          {/* Quick Blueprint Presets */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium hidden sm:inline">Presets:</span>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {SAMPLE_PROFILES.map((sample) => {
                const isCurrent = activeAccount.id === sample.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      onSelectSample(sample);
                      setInputUrl(sample.sourceUrl);
                      setPlatform(sample.profile.platform);
                    }}
                    className={`text-xs px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                      isCurrent
                        ? "bg-blue-600 text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                    }`}
                  >
                    {sample.profile.handle}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* Platform Selector Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {platformsList.map((p) => {
              const Icon = p.icon;
              const isSelected = platform === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  id={`platform-btn-${p.id}`}
                  onClick={() => setPlatform(p.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-blue-50 text-blue-700 border border-blue-300 shadow-xs"
                      : "bg-slate-50 text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isSelected ? "text-blue-600" : "text-slate-500"}`} />
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>

          {/* URL & Analysis Submit Bar */}
          <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Link className="h-4 w-4" />
              </div>
              <input
                type="text"
                id="profile-url-input"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="Paste Instagram, TikTok, X, or YouTube profile link or @handle..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
              />
            </div>

            <input
              type="text"
              id="custom-niche-input"
              value={customNiche}
              onChange={(e) => setCustomNiche(e.target.value)}
              placeholder="Optional Niche Context (e.g. SaaS, Fitness, Real Estate)"
              className="w-full sm:w-60 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
            />

            <button
              type="submit"
              id="btn-replicate-profile"
              disabled={isAnalyzing}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50 shrink-0"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Extracting DNA...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Replicate Account</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Active Mirrored Profile Header Summary */}
        <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div
              className={`h-10 w-10 rounded-full bg-gradient-to-tr ${activeAccount.profile.avatarPlaceholderBg || "from-blue-600 to-indigo-600"} flex items-center justify-center text-white font-black text-sm shadow-sm`}
            >
              {activeAccount.profile.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-slate-900 text-sm">
                  {activeAccount.profile.name}
                </span>
                <span className="text-slate-500 font-mono text-xs">
                  {activeAccount.profile.handle}
                </span>
                {activeAccount.profile.verified && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 fill-blue-100" />
                )}
              </div>
              <p className="text-slate-600 text-xs line-clamp-1">{activeAccount.profile.bio}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-lg border border-blue-200/80 shadow-2xs font-semibold text-slate-700 self-stretch sm:self-auto justify-between sm:justify-start">
            <div>
              <span className="font-bold text-slate-900">{activeAccount.profile.followers}</span>{" "}
              <span className="text-slate-400 font-normal">Followers</span>
            </div>
            <span>•</span>
            <div>
              <span className="font-bold text-blue-600">
                {activeAccount.aestheticFingerprint.themeName}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
