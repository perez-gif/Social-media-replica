import React from "react";
import {
  Menu,
  Zap,
  ChevronDown,
  Clock,
  Sparkles,
  Layers,
  Sliders,
  Film,
  Compass,
  Lightbulb,
  Calendar,
} from "lucide-react";
import { MirroredAccount } from "../types";

interface NavbarProps {
  activeTab: "mirror" | "dna" | "niche" | "ugc" | "ideas" | "autopilot" | "schedule";
  activeAccount: MirroredAccount;
  autopilotActive: boolean;
  setAutopilotActive: (active: boolean) => void;
  onOpenSideMenu: () => void;
  nextAutoPublishCountdown?: number;
  pendingQueueCount: number;
}

const TAB_TITLES: Record<
  "mirror" | "dna" | "niche" | "ugc" | "ideas" | "autopilot" | "schedule",
  { name: string; icon: any }
> = {
  mirror: { name: "Feed Mirror", icon: Layers },
  dna: { name: "Pattern DNA", icon: Sliders },
  ugc: { name: "AI Video & UGC", icon: Film },
  niche: { name: "Niche Transposer", icon: Compass },
  ideas: { name: "Idea Engine", icon: Lightbulb },
  autopilot: { name: "Autopilot Studio", icon: Zap },
  schedule: { name: "Schedule Calendar", icon: Calendar },
};

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  activeAccount,
  autopilotActive,
  setAutopilotActive,
  onOpenSideMenu,
  nextAutoPublishCountdown,
  pendingQueueCount,
}) => {
  const currentTab = TAB_TITLES[activeTab] || TAB_TITLES.mirror;
  const TabIcon = currentTab.icon;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-15 flex items-center justify-between gap-4">
        {/* Left Side: Prominent Sandwich Button + Brand + Current View */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Sandwich Button by the Side */}
          <button
            type="button"
            id="sandwich-menu-side-button"
            onClick={onOpenSideMenu}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs shadow-sm transition-all cursor-pointer group"
            title="Open Menu & All Options"
          >
            <Menu className="h-4 w-4 text-white group-hover:scale-110 transition-transform" />
            <span>Options</span>
          </button>

          {/* Clean Brand Logo */}
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 font-black">
              <Zap className="h-3.5 w-3.5 fill-white" />
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="font-black text-slate-900 tracking-tight text-sm">
                Social<span className="text-blue-600">Replica</span>
              </span>
              <span className="text-[9px] font-black uppercase px-1 py-0.2 rounded bg-blue-50 text-blue-700 border border-blue-200">
                AI
              </span>
            </div>
          </div>

          <div className="h-4 w-px bg-slate-200 hidden sm:block" />

          {/* Current Workspace Pill Indicator */}
          <div className="flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700">
            <TabIcon className="h-3.5 w-3.5 text-blue-600" />
            <span className="text-xs font-bold text-slate-900">{currentTab.name}</span>
          </div>
        </div>

        {/* Right Side: Active Profile & Live Status */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Active Profile Pill (Clicking opens sandwich drawer) */}
          <button
            type="button"
            id="navbar-active-profile-pill"
            onClick={onOpenSideMenu}
            className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-xl bg-slate-50 hover:bg-blue-50/70 border border-slate-200 hover:border-blue-300 text-slate-800 transition-all cursor-pointer"
            title="Click to switch account DNA or view options"
          >
            <div
              className={`h-5 w-5 rounded-full bg-gradient-to-tr ${
                activeAccount.profile.avatarPlaceholderBg || "from-blue-600 to-indigo-600"
              } flex items-center justify-center text-white font-black text-[9px]`}
            >
              {activeAccount.profile.name.slice(0, 2).toUpperCase()}
            </div>
            <span className="text-xs font-bold font-mono truncate max-w-[90px] sm:max-w-[120px]">
              {activeAccount.profile.handle}
            </span>
            <ChevronDown className="h-3 w-3 text-slate-400" />
          </button>

          {/* Auto-Publish Status Pill (Clicking toggles or opens settings) */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2 py-1 rounded-xl text-xs">
            <button
              type="button"
              id="navbar-autopilot-quick-toggle"
              onClick={() => setAutopilotActive(!autopilotActive)}
              className={`flex items-center gap-1.5 font-bold text-[11px] px-2 py-0.5 rounded-md cursor-pointer transition-all ${
                autopilotActive
                  ? "bg-blue-600 text-white shadow-2xs"
                  : "bg-slate-200 text-slate-600"
              }`}
              title="Toggle Auto-Publish Scheduler"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  autopilotActive ? "bg-white animate-pulse" : "bg-slate-400"
                }`}
              />
              <span>{autopilotActive ? "AUTO-POST ON" : "PAUSED"}</span>
            </button>

            {autopilotActive && typeof nextAutoPublishCountdown === "number" && (
              <div
                className="hidden md:flex items-center gap-1 text-[11px] font-mono font-bold text-blue-700 pl-1 border-l border-slate-200"
                title="Countdown to next auto-dispatch"
              >
                <Clock className="h-3 w-3 text-blue-600" />
                <span>00:{nextAutoPublishCountdown.toString().padStart(2, "0")}s</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
