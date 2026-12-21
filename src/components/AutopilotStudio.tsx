import React, { useState } from "react";
import {
  Zap,
  Sparkles,
  Calendar,
  Clock,
  Send,
  CheckCircle2,
  Play,
  RotateCw,
  Radio,
  Sliders,
  Layers,
  Video,
  Download,
  AlertCircle,
  Activity,
  Instagram,
  Twitter,
  Linkedin,
  Loader2,
  Plus,
  Flame,
  Check,
  Pause,
} from "lucide-react";
import confetti from "canvas-confetti";
import { AutopilotBatch, AutopilotLog, MirroredAccount, PostItem, SocialPlatform } from "../types";
import { CarouselSlideViewer } from "./CarouselSlideViewer";
import { VideoReelPlayer } from "./VideoReelPlayer";

interface AutopilotStudioProps {
  account: MirroredAccount;
  autopilotActive: boolean;
  setAutopilotActive: (active: boolean) => void;
  scheduledQueue: PostItem[];
  setScheduledQueue: React.Dispatch<React.SetStateAction<PostItem[]>>;
  autopilotLogs: AutopilotLog[];
  setAutopilotLogs: React.Dispatch<React.SetStateAction<AutopilotLog[]>>;
  onPublishPost: (post: PostItem) => void;
  // Auto-Publish Scheduler state passed from App hook
  autoPublishCountdown: number;
  autoPublishInterval: number;
  setAutoPublishInterval: (sec: number) => void;
  onTriggerInstantAutoPublish: () => void;
  totalAutoPublishedCount: number;
  nextUpPost: PostItem | null;
}

export const AutopilotStudio: React.FC<AutopilotStudioProps> = ({
  account,
  autopilotActive,
  setAutopilotActive,
  scheduledQueue,
  setScheduledQueue,
  autopilotLogs,
  setAutopilotLogs,
  onPublishPost,
  autoPublishCountdown,
  autoPublishInterval,
  setAutoPublishInterval,
  onTriggerInstantAutoPublish,
  totalAutoPublishedCount,
  nextUpPost,
}) => {
  const [batchDays, setBatchDays] = useState<number>(7);
  const [isGeneratingBatch, setIsGeneratingBatch] = useState<boolean>(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>([
    "instagram",
    "tiktok",
    "twitter",
    "linkedin",
    "threads",
  ]);
  const [customNiche, setCustomNiche] = useState<string>(account.profile.category || "General");

  const togglePlatform = (p: SocialPlatform) => {
    if (selectedPlatforms.includes(p)) {
      if (selectedPlatforms.length > 1) {
        setSelectedPlatforms(selectedPlatforms.filter((x) => x !== p));
      }
    } else {
      setSelectedPlatforms([...selectedPlatforms, p]);
    }
  };

  const handleGenerateAutopilotBatch = async () => {
    setIsGeneratingBatch(true);
    const newLog: AutopilotLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toLocaleTimeString(),
      type: "schedule",
      message: `Initiating ${batchDays}-day content autopilot batch for niche "${customNiche}"...`,
    };
    setAutopilotLogs((prev) => [newLog, ...prev]);

    try {
      const response = await fetch("/api/gemini/autopilot-batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          daysCount: batchDays,
          niche: customNiche,
          patternDNA: account.patternDNA,
          aestheticTheme: account.aestheticFingerprint.themeName,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate autopilot batch");
      }

      const batchData: AutopilotBatch = await response.json();

      const newPosts: PostItem[] = (batchData.calendar || []).map((item, idx) => ({
        ...item.post,
        id: item.post.id
          ? `${item.post.id}-${Date.now()}-${idx}`
          : `batch-post-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
        scheduledTime: `${item.dayName} at ${item.scheduledTime}`,
        targetPlatforms: selectedPlatforms,
        status: "scheduled",
      }));

      setScheduledQueue((prev) => [...newPosts, ...prev]);

      const successLog: AutopilotLog = {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toLocaleTimeString(),
        type: "success",
        message: `Successfully generated and queued ${newPosts.length} multi-format posts with cross-platform sync.`,
      };
      setAutopilotLogs((prev) => [successLog, ...prev]);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err: any) {
      console.error("Autopilot batch error:", err);
      const errLog: AutopilotLog = {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toLocaleTimeString(),
        type: "info",
        message: `Error generating batch: ${err.message}`,
      };
      setAutopilotLogs((prev) => [errLog, ...prev]);
    } finally {
      setIsGeneratingBatch(false);
    }
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(scheduledQueue, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `social-autopilot-schedule-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const pendingPostsCount = scheduledQueue.filter(
    (p) => p.status === "scheduled" || !p.status
  ).length;
  const publishedPostsCount = scheduledQueue.filter(
    (p) => p.status === "published"
  ).length;

  return (
    <div id="autopilot-studio-view" className="flex flex-col gap-6">
      {/* Master Autopilot Status & Simulated Auto-Publish Bar */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-2xl p-6 sm:p-7 text-white shadow-xl shadow-blue-500/10 flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div
              className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-all ${
                autopilotActive
                  ? "bg-white text-blue-600 shadow-md shadow-white/20"
                  : "bg-white/20 text-white border border-white/30"
              }`}
            >
              <Zap className={`h-6 w-6 ${autopilotActive ? "animate-bounce" : ""}`} />
            </div>

            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Simulated Auto-Publish Autopilot Engine
                </h2>
                <span
                  className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                    autopilotActive
                      ? "bg-white text-blue-700 shadow-xs"
                      : "bg-white/20 text-white"
                  }`}
                >
                  {autopilotActive ? "LIVE AUTO-PUBLISHER ON" : "STANDBY"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-xl">
                Automatically triggers simulated live dispatches across Instagram, TikTok, LinkedIn, and X when the scheduled timer fires.
              </p>
            </div>
          </div>

          {/* Autopilot Controller & Master Toggle */}
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 self-stretch lg:self-auto justify-between sm:justify-start">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold text-white">Auto-Publish</span>
              <button
                id="btn-toggle-autopilot-master"
                type="button"
                onClick={() => setAutopilotActive(!autopilotActive)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  autopilotActive ? "bg-white shadow-md shadow-white/30" : "bg-white/30"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full transition-transform ${
                    autopilotActive ? "translate-x-6 bg-blue-600" : "translate-x-1 bg-white"
                  }`}
                />
              </button>
            </div>

            <div className="h-4 w-px bg-white/20" />

            <button
              type="button"
              id="btn-trigger-dispatch-cycle"
              onClick={onTriggerInstantAutoPublish}
              disabled={pendingPostsCount === 0}
              className="flex items-center justify-center gap-1.5 bg-white hover:bg-blue-50 text-blue-700 font-bold text-xs px-3.5 py-2 rounded-xl shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5 text-blue-600" />
              <span>Publish Next Now</span>
            </button>
          </div>
        </div>

        {/* Live Auto-Publish Simulated Hook Monitor Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center text-white font-mono font-black text-sm shrink-0 border border-white/30">
              {autopilotActive && pendingPostsCount > 0 ? (
                <span>{autoPublishCountdown}s</span>
              ) : (
                <span>--</span>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2 font-bold text-white">
                <span>Next Auto-Dispatch Trigger:</span>
                {autopilotActive && pendingPostsCount > 0 ? (
                  <span className="bg-white text-blue-700 px-2 py-0.5 rounded font-black font-mono">
                    00:{autoPublishCountdown.toString().padStart(2, "0")}s
                  </span>
                ) : (
                  <span className="text-blue-200">Paused (Queue is empty or paused)</span>
                )}
              </div>
              <p className="text-blue-100 text-[11px] mt-0.5 truncate max-w-md">
                {nextUpPost ? (
                  <>
                    Target Post: <span className="font-semibold text-white">"{nextUpPost.title}"</span>
                  </>
                ) : (
                  "Add posts to queue below to start the scheduler."
                )}
              </p>
            </div>
          </div>

          {/* Speed / Cadence Interval Selector */}
          <div className="flex items-center gap-2 self-stretch md:self-auto justify-between md:justify-start">
            <span className="text-blue-100 font-semibold text-[11px]">Speed:</span>
            <div className="flex items-center gap-1 bg-white/10 p-1 rounded-lg border border-white/20">
              {[
                { sec: 5, label: "5s" },
                { sec: 15, label: "15s" },
                { sec: 30, label: "30s" },
                { sec: 60, label: "60s" },
              ].map((opt) => (
                <button
                  key={opt.sec}
                  type="button"
                  onClick={() => setAutoPublishInterval(opt.sec)}
                  className={`px-2.5 py-1 rounded text-[10px] font-extrabold cursor-pointer transition-all ${
                    autoPublishInterval === opt.sec
                      ? "bg-white text-blue-700 shadow-xs"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Batch Generator on Left, Sync & Live Logs on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Batch Generator Settings */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-blue-600" />
              <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
                Generate Content Batch on Autopilot
              </h3>
            </div>
            <span className="text-xs text-blue-600 font-mono font-bold">
              DNA: {account.aestheticFingerprint.themeName.split(" ")[0]}
            </span>
          </div>

          {/* Batch Duration Picker */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-700">
              Calendar Batch Span
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[3, 7, 14, 30].map((days) => (
                <button
                  key={days}
                  type="button"
                  id={`batch-days-${days}`}
                  onClick={() => setBatchDays(days)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    batchDays === days
                      ? "bg-blue-600 text-white shadow-xs shadow-blue-500/20"
                      : "bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-white"
                  }`}
                >
                  {days} Days
                </button>
              ))}
            </div>
          </div>

          {/* Target Niche Focus */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">
              Niche / Industry Target for This Batch
            </label>
            <input
              type="text"
              id="autopilot-niche-input"
              value={customNiche}
              onChange={(e) => setCustomNiche(e.target.value)}
              placeholder="e.g. Modern B2B SaaS Growth & AI Architecture"
              className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
          </div>

          {/* Cross-Platform Synchronization Checklist */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
              <span>Cross-Platform Sync Channels</span>
              <span className="text-[11px] text-blue-600 font-normal">
                {selectedPlatforms.length} platforms synced
              </span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(
                [
                  { id: "instagram", name: "Instagram", icon: Instagram },
                  { id: "tiktok", name: "TikTok", icon: Play },
                  { id: "twitter", name: "X / Twitter", icon: Twitter },
                  { id: "linkedin", name: "LinkedIn", icon: Linkedin },
                  { id: "threads", name: "Threads", icon: Activity },
                ] as const
              ).map((p) => {
                const isSelected = selectedPlatforms.includes(p.id);
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    type="button"
                    id={`sync-platform-${p.id}`}
                    onClick={() => togglePlatform(p.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-blue-50 border-blue-600 text-blue-700 shadow-2xs"
                        : "bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-white"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{p.name}</span>
                    {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 ml-auto" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Batch Generator Action */}
          <button
            type="button"
            id="btn-generate-autopilot-batch"
            onClick={handleGenerateAutopilotBatch}
            disabled={isGeneratingBatch}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50 mt-2"
          >
            {isGeneratingBatch ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Crafting {batchDays}-Day Multi-Format Batch...</span>
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" />
                <span>Launch {batchDays}-Day Autopilot Generation</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: Live Auto-Sync Activity Log */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-blue-600" />
              <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-800">
                Live Auto-Post Dispatcher
              </h3>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-ping" />
              <span className="text-[10px] text-blue-600 font-mono font-bold">ONLINE</span>
            </div>
          </div>

          {/* Queue Statistics Pill Bar */}
          <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
            <div>
              <div className="text-base font-extrabold text-slate-900">{scheduledQueue.length}</div>
              <div className="text-[10px] text-slate-500 font-medium">Total Items</div>
            </div>
            <div>
              <div className="text-base font-extrabold text-blue-600">
                {pendingPostsCount}
              </div>
              <div className="text-[10px] text-slate-500 font-medium">Scheduled</div>
            </div>
            <div>
              <div className="text-base font-extrabold text-emerald-600">
                {publishedPostsCount}
              </div>
              <div className="text-[10px] text-slate-500 font-medium">Published</div>
            </div>
          </div>

          {/* Real-time Event Log */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold text-slate-700">Real-Time Dispatch Events:</span>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 h-64 overflow-y-auto font-mono text-[11px] flex flex-col gap-2 no-scrollbar">
              {autopilotLogs.length === 0 ? (
                <div className="text-slate-400 text-center my-auto">
                  Autopilot engine initialized. No actions logged yet.
                </div>
              ) : (
                autopilotLogs.map((log, index) => (
                  <div
                    key={`${log.id}-${index}`}
                    className={`p-2.5 rounded-lg border text-left leading-tight ${
                      log.type === "success"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800 font-medium"
                        : log.type === "dispatch"
                        ? "bg-blue-50 border-blue-200 text-blue-800 font-medium"
                        : log.type === "schedule"
                        ? "bg-sky-50 border-sky-200 text-sky-800 font-medium"
                        : "bg-white border-slate-200 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[9px] opacity-70 mb-0.5">
                      <span>[{log.timestamp}]</span>
                      <span className="uppercase font-bold">{log.type}</span>
                    </div>
                    <div>{log.message}</div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Export Calendar */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="text-xs text-slate-500">Backup & Sync:</span>
            <button
              type="button"
              id="btn-export-calendar-json"
              onClick={handleExportJSON}
              className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 font-bold cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Schedule (.JSON)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scheduled Queue Cards View */}
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-blue-600" />
            <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
              Active Autopilot Content Queue ({scheduledQueue.length} items)
            </h3>
          </div>
        </div>

        {scheduledQueue.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center flex flex-col items-center justify-center gap-3 shadow-sm">
            <Calendar className="h-8 w-8 text-slate-400" />
            <div className="text-sm font-bold text-slate-800">Your autopilot queue is empty</div>
            <p className="text-xs text-slate-500 max-w-sm">
              Click "Launch 7-Day Autopilot Generation" above to automatically generate a full campaign.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scheduledQueue.map((post) => (
              <div
                key={post.id}
                id={`queue-card-${post.id}`}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-blue-300 hover:shadow-md transition-all"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                      {post.type}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        post.status === "published"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-blue-50 text-blue-700 border border-blue-200"
                      }`}
                    >
                      {post.status === "published" ? "PUBLISHED" : "QUEUED"}
                    </span>
                  </div>

                  <h4 className="text-sm font-extrabold text-slate-900 truncate">{post.title}</h4>

                  {/* Media Render Preview */}
                  <div className="w-full">
                    {post.type === "carousel" && post.slides ? (
                      <CarouselSlideViewer
                        slides={post.slides}
                        title={post.title}
                        defaultAccentColor="#2563EB"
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
                        <span className="text-[10px] text-slate-400">{post.scheduledTime}</span>
                      </div>
                    )}
                  </div>

                  <div className="text-[11px] text-slate-500 flex items-center gap-1.5 font-medium">
                    <Clock className="h-3.5 w-3.5 text-blue-600" />
                    <span className="font-mono">{post.scheduledTime}</span>
                  </div>
                </div>

                {/* Queue Card Footer Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-1">
                    {(post.targetPlatforms || selectedPlatforms).map((p) => (
                      <span
                        key={p}
                        className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200"
                      >
                        {p.slice(0, 2)}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onPublishPost(post)}
                    className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3 py-1.5 rounded-lg shadow-xs transition-all cursor-pointer"
                  >
                    <Send className="h-3 w-3" />
                    <span>Publish</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
