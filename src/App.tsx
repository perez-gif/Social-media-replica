import React, { useState, useCallback } from "react";
import { Navbar } from "./components/Navbar";
import { SideMenuDrawer } from "./components/SideMenuDrawer";
import { FeedMirrorView } from "./components/FeedMirrorView";
import { PatternDNAPanel } from "./components/PatternDNAPanel";
import { NicheTransposer } from "./components/NicheTransposer";
import { IdeaGenerator } from "./components/IdeaGenerator";
import { AutopilotStudio } from "./components/AutopilotStudio";
import { ScheduleCalendarView } from "./components/ScheduleCalendarView";
import { UGCMirrorStudio } from "./components/UGCMirrorStudio";
import { PostDetailModal } from "./components/PostDetailModal";
import { SAMPLE_PROFILES } from "./data/sampleProfiles";
import { AutopilotLog, MirroredAccount, PostItem, SocialPlatform } from "./types";
import { useAutoPublishScheduler } from "./hooks/useAutoPublishScheduler";
import confetti from "canvas-confetti";
import { Send, CheckCircle2, Sparkles, Zap, Menu } from "lucide-react";

export function App() {
  const [activeAccount, setActiveAccount] = useState<MirroredAccount>(SAMPLE_PROFILES[0]);
  const [activeTab, setActiveTab] = useState<
    "mirror" | "dna" | "niche" | "ugc" | "ideas" | "autopilot" | "schedule"
  >("mirror");
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [selectedPost, setSelectedPost] = useState<PostItem | null>(null);
  const [isSideMenuOpen, setIsSideMenuOpen] = useState<boolean>(false);

  // Global scheduled queue & autopilot engine state
  const [autopilotActive, setAutopilotActive] = useState<boolean>(true);
  const [scheduledQueue, setScheduledQueue] = useState<PostItem[]>([
    {
      id: "init-queue-1",
      type: "carousel",
      title: "5 Autonomous Systems Every 7-Figure Founder Built in 2026",
      badge: "SLIDE CAROUSEL",
      caption: "Stop trading hours for linear growth. Here are the 5 autonomous systems top operators deploy to scale.\n\nSave this for your next sprint planning.",
      hashtags: ["#systems", "#operations", "#saasgrowth", "#founderlifestyle"],
      scheduledTime: "Monday at 11:30 AM",
      slides: [
        { slideNumber: 1, title: "5 Autonomous Systems", subtitle: "That scaled our ARR by 340%", tag: "FRAMEWORK", visualPrompt: "Clean architectural grid diagram" },
        { slideNumber: 2, title: "1. Asynchronous Inbox Routing", subtitle: "Zero context switching during peak deep work", visualPrompt: "Minimal workflow diagram" },
        { slideNumber: 3, title: "2. Real-time UGC Pipeline", subtitle: "AI-generated avatar video reels posted daily", visualPrompt: "Video workflow flowchart" },
        { slideNumber: 4, title: "3. Retention Feedback Loops", subtitle: "Automated NPS-triggered workflows", visualPrompt: "Bar metric growth comparison" },
        { slideNumber: 5, title: "Ready to automate?", subtitle: "Drop 'SCALE' in the DMs for the full open-source repo", tag: "NEXT STEP" }
      ],
      targetPlatforms: ["instagram", "linkedin"],
      status: "scheduled",
    },
    {
      id: "init-queue-2",
      type: "video",
      title: "POV: You Replaced 10 Agency Retainers with 1 Autopilot System",
      badge: "REEL / TIKTOK",
      caption: "Why pay $15,000/mo for manual social media repurposing when AI can replicate high-performing aesthetic DNA instantly?\n\nLink in bio to test it.",
      hashtags: ["#ugccreator", "#aivideo", "#veo3", "#growthhacking"],
      scheduledTime: "Tuesday at 4:30 PM",
      hookText: "We fired our $15k agency.",
      videoDuration: "0:30",
      soundTrack: "Trending Minimalist Deep Tech Bassline (124 BPM)",
      videoModelUsed: "veo-3.1",
      targetPlatforms: ["tiktok", "instagram", "youtube"],
      status: "scheduled",
    },
    {
      id: "init-queue-3",
      type: "photo",
      title: "Clean Workspace Minimalist Architecture & Morning Sprint",
      badge: "PHOTO ASSET",
      caption: "Clarity of space precedes clarity of execution. The morning desk setup.\n\n#deepwork #productivity #minimalist",
      hashtags: ["#deepwork", "#productivity", "#minimalist"],
      scheduledTime: "Wednesday at 9:00 AM",
      targetPlatforms: ["instagram", "twitter"],
      status: "scheduled",
    }
  ]);

  const [autopilotLogs, setAutopilotLogs] = useState<AutopilotLog[]>([
    {
      id: "log-1",
      timestamp: "11:30 AM",
      type: "success",
      message: "Synchronized with source account @alexvance_growth. Aesthetic DNA indexed.",
    },
    {
      id: "log-2",
      timestamp: "12:05 PM",
      type: "schedule",
      message: "Scheduled initial 3 assets across Instagram, TikTok, LinkedIn.",
    },
  ]);

  // Toast Notification state
  const [toastNotification, setToastNotification] = useState<{
    id: string;
    title: string;
    description: string;
    type?: "auto" | "manual" | "info";
  } | null>(null);

  const showToast = useCallback(
    (title: string, description: string, type: "auto" | "manual" | "info" = "info") => {
      setToastNotification({
        id: `toast-${Date.now()}`,
        title,
        description,
        type,
      });
      setTimeout(() => setToastNotification(null), 4000);
    },
    []
  );

  // Hook: Simulated Auto-Publish Scheduler
  const handleAutoPublished = useCallback(
    (post: PostItem) => {
      const channels = (post.targetPlatforms || ["Instagram", "TikTok"]).join(", ");
      showToast(
        `Auto-Published to ${channels}!`,
        `"${post.title}" was automatically dispatched by the Autopilot scheduler.`,
        "auto"
      );
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
      });
    },
    [showToast]
  );

  const {
    countdown,
    intervalSeconds,
    setIntervalSeconds,
    nextUpPost,
    totalAutoPublished,
    publishNextInQueue,
  } = useAutoPublishScheduler({
    autopilotActive,
    scheduledQueue,
    setScheduledQueue,
    setAutopilotLogs,
    onAutoPublished: handleAutoPublished,
    defaultIntervalSeconds: 15,
  });

  // Replicate Profile Action Handler
  const handleAnalyzeProfile = async (
    url: string,
    platform: SocialPlatform,
    customNiche?: string
  ) => {
    setIsAnalyzing(true);
    try {
      const response = await fetch("/api/gemini/scrape-and-replicate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileUrl: url, platform, customNiche }),
      });

      if (!response.ok) {
        throw new Error("Failed to replicate profile");
      }

      const replicatedData: MirroredAccount = await response.json();
      setActiveAccount(replicatedData);
      setActiveTab("mirror");

      setAutopilotLogs((prev) => [
        {
          id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: new Date().toLocaleTimeString(),
          type: "success",
          message: `Ingested ${replicatedData.profile.handle} (${replicatedData.profile.platform}). Reverse-engineered ${replicatedData.posts?.length || 0} assets.`,
        },
        ...prev,
      ]);

      confetti({
        particleCount: 90,
        spread: 60,
        origin: { y: 0.6 },
      });

      showToast(
        "Aesthetic DNA Ingested!",
        `Successfully replicated pattern from ${replicatedData.profile.handle}.`,
        "info"
      );
    } catch (err: any) {
      console.error("Scrape error:", err);
      showToast("Replication Error", "Unable to replicate profile. Please check the URL.", "info");
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Add a post to queue
  const handleQueuePost = (post: PostItem) => {
    const queueItem: PostItem = {
      ...post,
      id: `queue-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      status: "scheduled",
      scheduledTime: post.scheduledTime || "Tomorrow at 11:30 AM",
    };

    setScheduledQueue((prev) => [queueItem, ...prev]);

    setAutopilotLogs((prev) => [
      {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toLocaleTimeString(),
        type: "schedule",
        message: `Queued "${post.title}" for ${queueItem.scheduledTime}.`,
      },
      ...prev,
    ]);

    showToast(
      "Added to Autopilot Queue",
      `"${post.title.slice(0, 32)}..." scheduled for ${queueItem.scheduledTime}.`,
      "info"
    );
  };

  // Immediate Publish Action
  const handlePublishPost = (post: PostItem) => {
    setScheduledQueue((prev) => {
      const exists = prev.some((p) => p.id === post.id);
      if (exists) {
        return prev.map((p) => (p.id === post.id ? { ...p, status: "published" } : p));
      } else {
        return [{ ...post, status: "published" }, ...prev];
      }
    });

    const channels = (post.targetPlatforms || ["Instagram", "TikTok"]).join(", ");

    setAutopilotLogs((prev) => [
      {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toLocaleTimeString(),
        type: "dispatch",
        message: `Dispatched post "${post.title}" across ${channels}!`,
      },
      ...prev,
    ]);

    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.7 },
    });

    showToast(
      "Published Immediately!",
      `"${post.title.slice(0, 32)}..." dispatched to ${channels}.`,
      "manual"
    );
  };

  const handleRemovePostFromQueue = (postId: string) => {
    setScheduledQueue((prev) => prev.filter((p) => p.id !== postId));
    showToast("Removed from Queue", "Post was removed from the active schedule.", "info");
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(scheduledQueue, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `social-autopilot-schedule-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("Schedule Exported", "Downloaded JSON file with all queued items.", "info");
  };

  const pendingPostsCount = scheduledQueue.filter(
    (p) => p.status === "scheduled" || !p.status
  ).length;
  const publishedPostsCount = scheduledQueue.filter(
    (p) => p.status === "published"
  ).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Toast Notification Alert Banner */}
      {toastNotification && (
        <div
          id="toast-notification-banner"
          className="fixed bottom-6 right-6 z-50 bg-white border border-slate-200 text-slate-900 px-4 py-3.5 rounded-2xl shadow-2xl flex items-start gap-3.5 max-w-sm animate-fade-in ring-1 ring-black/5"
        >
          <div
            className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
              toastNotification.type === "auto"
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : toastNotification.type === "manual"
                ? "bg-emerald-600 text-white"
                : "bg-slate-100 text-blue-600"
            }`}
          >
            {toastNotification.type === "auto" ? (
              <Zap className="h-5 w-5 fill-white animate-bounce" />
            ) : toastNotification.type === "manual" ? (
              <Send className="h-4 w-4" />
            ) : (
              <CheckCircle2 className="h-5 w-5" />
            )}
          </div>

          <div className="flex flex-col gap-0.5 flex-1">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-slate-900">
                {toastNotification.title}
              </h4>
              {toastNotification.type === "auto" && (
                <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  AUTO-HOOK
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">
              {toastNotification.description}
            </p>
          </div>
        </div>
      )}

      {/* Clean Decluttered Top Navbar with Side Sandwich Button */}
      <Navbar
        activeTab={activeTab}
        activeAccount={activeAccount}
        autopilotActive={autopilotActive}
        setAutopilotActive={setAutopilotActive}
        onOpenSideMenu={() => setIsSideMenuOpen(true)}
        nextAutoPublishCountdown={autopilotActive && nextUpPost ? countdown : undefined}
        pendingQueueCount={pendingPostsCount}
      />

      {/* Side Sandwich Drawer housing ALL Options & Tools */}
      <SideMenuDrawer
        isOpen={isSideMenuOpen}
        onClose={() => setIsSideMenuOpen(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeAccount={activeAccount}
        onSelectSample={(account) => {
          setActiveAccount(account);
          showToast(
            "Account Selected",
            `Loaded verified preset: ${account.profile.handle}`,
            "info"
          );
        }}
        onAnalyzeProfile={handleAnalyzeProfile}
        isAnalyzing={isAnalyzing}
        autopilotActive={autopilotActive}
        setAutopilotActive={setAutopilotActive}
        countdown={countdown}
        intervalSeconds={intervalSeconds}
        setIntervalSeconds={setIntervalSeconds}
        pendingPostsCount={pendingPostsCount}
        publishedPostsCount={publishedPostsCount}
        totalPostsCount={scheduledQueue.length}
        onTriggerInstantPublish={publishNextInQueue}
        onExportJSON={handleExportJSON}
      />

      {/* Main Container: Uncluttered, Spacious, Focused Viewports */}
      <main className="max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 flex flex-col gap-6 flex-1">
        {/* Tab Viewport Routing */}
        <div className="flex-1">
          {activeTab === "mirror" && (
            <FeedMirrorView
              account={activeAccount}
              onSelectPost={(post) => setSelectedPost(post)}
              onQueuePost={handleQueuePost}
              onPublishPost={handlePublishPost}
            />
          )}

          {activeTab === "dna" && (
            <PatternDNAPanel
              aestheticFingerprint={activeAccount.aestheticFingerprint}
              patternDNA={activeAccount.patternDNA}
              onUseHookFormula={(hook) => {
                setActiveTab("ideas");
                showToast(
                  "Hook Formula Loaded",
                  `Formula loaded into Idea Generator!`,
                  "info"
                );
              }}
            />
          )}

          {activeTab === "ugc" && (
            <UGCMirrorStudio
              onQueuePost={handleQueuePost}
              onPublishPost={handlePublishPost}
            />
          )}

          {activeTab === "niche" && (
            <NicheTransposer
              sourceAccount={activeAccount}
              onAddPostToSchedule={handleQueuePost}
              onPublishPost={handlePublishPost}
            />
          )}

          {activeTab === "ideas" && (
            <IdeaGenerator
              account={activeAccount}
              onAddPostToSchedule={handleQueuePost}
              onPublishPost={handlePublishPost}
            />
          )}

          {activeTab === "autopilot" && (
            <AutopilotStudio
              account={activeAccount}
              autopilotActive={autopilotActive}
              setAutopilotActive={setAutopilotActive}
              scheduledQueue={scheduledQueue}
              setScheduledQueue={setScheduledQueue}
              autopilotLogs={autopilotLogs}
              setAutopilotLogs={setAutopilotLogs}
              onPublishPost={handlePublishPost}
              autoPublishCountdown={countdown}
              autoPublishInterval={intervalSeconds}
              setAutoPublishInterval={setIntervalSeconds}
              onTriggerInstantAutoPublish={publishNextInQueue}
              totalAutoPublishedCount={totalAutoPublished}
              nextUpPost={nextUpPost}
            />
          )}

          {activeTab === "schedule" && (
            <ScheduleCalendarView
              scheduledPosts={scheduledQueue}
              onSelectPost={(post) => setSelectedPost(post)}
              onPublishPost={handlePublishPost}
              onRemovePost={handleRemovePostFromQueue}
            />
          )}
        </div>
      </main>

      {/* Floating Side Sandwich Button (Quick access to all options) */}
      <button
        type="button"
        id="floating-side-sandwich-button"
        onClick={() => setIsSideMenuOpen(true)}
        className="fixed left-4 bottom-6 z-30 flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold shadow-xl border border-slate-700/40 hover:shadow-blue-500/25 transition-all cursor-pointer group"
        title="Open Side Menu & All Options"
      >
        <Menu className="h-4 w-4 text-white group-hover:scale-110 transition-transform" />
        <span className="font-extrabold tracking-wide">Options</span>
      </button>

      {/* Post Detail & Inspection Modal */}
      <PostDetailModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
        onQueuePost={handleQueuePost}
        onPublishPost={handlePublishPost}
      />
    </div>
  );
}

export default App;
