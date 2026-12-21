import React, { useState } from "react";
import {
  Sparkles,
  Layers,
  Video,
  Image as ImageIcon,
  Clock,
  Send,
  Plus,
  Copy,
  Check,
  CheckCircle2,
  Sliders,
  Palette,
  Eye,
  Flame,
} from "lucide-react";
import { MirroredAccount, PostItem, PostType } from "../types";
import { CarouselSlideViewer } from "./CarouselSlideViewer";
import { VideoReelPlayer } from "./VideoReelPlayer";

interface FeedMirrorViewProps {
  account: MirroredAccount;
  onSelectPost: (post: PostItem) => void;
  onQueuePost: (post: PostItem) => void;
  onPublishPost: (post: PostItem) => void;
}

export const FeedMirrorView: React.FC<FeedMirrorViewProps> = ({
  account,
  onSelectPost,
  onQueuePost,
  onPublishPost,
}) => {
  const [filter, setFilter] = useState<PostType | "all">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const posts = account.posts || [];
  const filteredPosts = filter === "all" ? posts : posts.filter((p) => p.type === filter);

  const copyCaption = (post: PostItem) => {
    const text = `${post.caption}\n\n${(post.hashtags || []).join(" ")}`;
    navigator.clipboard.writeText(text);
    setCopiedId(post.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="feed-mirror-view" className="flex flex-col gap-6">
      {/* Aesthetic Profile Fingerprint Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div
            className={`h-14 w-14 rounded-2xl bg-gradient-to-tr ${account.profile.avatarPlaceholderBg || "from-blue-600 to-indigo-600"} flex items-center justify-center text-white font-black text-xl shadow-md shrink-0`}
          >
            {account.profile.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                {account.profile.name}
              </h2>
              <span className="text-xs text-blue-600 font-mono font-bold">
                {account.profile.handle}
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1 max-w-xl">{account.profile.bio}</p>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs font-semibold text-slate-500">
              <span>{account.profile.followers} Followers</span>
              <span>•</span>
              <span>{account.profile.postsCount} Posts</span>
              <span>•</span>
              <span className="text-blue-600 font-bold">{account.profile.category}</span>
            </div>
          </div>
        </div>

        {/* Extracted Aesthetic Fingerprint Pill */}
        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex flex-col gap-2 self-stretch md:self-auto min-w-[240px]">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 flex items-center gap-1.5">
              <Palette className="h-3.5 w-3.5 text-blue-600" />
              <span>Aesthetic DNA</span>
            </span>
            <span className="text-blue-700 font-bold text-[11px] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              {account.aestheticFingerprint.themeName}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {account.aestheticFingerprint.colorPalette.map((hex, i) => (
              <div
                key={i}
                className="h-5 flex-1 rounded-md border border-slate-300 shadow-2xs"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Media Format Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
          {(
            [
              { id: "all", label: "All Formats", icon: Sparkles },
              { id: "carousel", label: "Carousels (Multi-Slide)", icon: Layers },
              { id: "video", label: "Video / Reels (9:16)", icon: Video },
              { id: "photo", label: "Single Photos", icon: ImageIcon },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                id={`filter-tab-${tab.id}`}
                onClick={() => setFilter(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-xs text-slate-500 font-medium self-end sm:self-auto">
          Showing <span className="font-bold text-slate-900">{filteredPosts.length}</span> replicated assets
        </span>
      </div>

      {/* Grid of Replicated Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            id={`post-card-${post.id}`}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between gap-4 group"
          >
            <div className="flex flex-col gap-3">
              {/* Header Badge & Scheduled Slot */}
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                    post.type === "carousel"
                      ? "bg-blue-50 text-blue-700 border border-blue-200"
                      : post.type === "video"
                      ? "bg-sky-50 text-sky-700 border border-sky-200"
                      : "bg-indigo-50 text-indigo-700 border border-indigo-200"
                  }`}
                >
                  {post.type} ASSET
                </span>
                <span className="text-[11px] font-mono font-medium text-slate-500 flex items-center gap-1">
                  <Clock className="h-3 w-3 text-blue-600" />
                  <span>{post.scheduledTime || "Optimal Time"}</span>
                </span>
              </div>

              {/* Title */}
              <h3 className="text-sm font-extrabold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                {post.title}
              </h3>

              {/* Render Media Viewers */}
              <div className="w-full">
                {post.type === "carousel" && post.slides ? (
                  <CarouselSlideViewer
                    slides={post.slides}
                    title={post.title}
                    defaultAccentColor={account.aestheticFingerprint.colorPalette[1] || "#2563EB"}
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
                    <span className="text-[10px] font-bold text-blue-400 uppercase">EDITORIAL PHOTO</span>
                    <p className="text-sm font-bold">"{post.caption.slice(0, 100)}..."</p>
                    <span className="text-[10px] text-slate-400">{account.aestheticFingerprint.themeName}</span>
                  </div>
                )}
              </div>

              {/* Caption Preview Box */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700 line-clamp-3 leading-relaxed font-sans">
                {post.caption}
              </div>

              {/* Hashtag Preview */}
              {post.hashtags && post.hashtags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {post.hashtags.slice(0, 4).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                  {post.hashtags.length > 4 && (
                    <span className="text-[10px] text-slate-400 self-center">
                      +{post.hashtags.length - 4} more
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Post Action Buttons */}
            <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onSelectPost(post)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
              >
                <Eye className="h-3 w-3" />
                <span>Inspect</span>
              </button>

              <button
                type="button"
                onClick={() => copyCaption(post)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all cursor-pointer"
                title="Copy Caption & Tags"
              >
                {copiedId === post.id ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => onQueuePost(post)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-xs shadow-blue-500/20 transition-all cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>Queue</span>
              </button>

              <button
                type="button"
                onClick={() => onPublishPost(post)}
                className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-all cursor-pointer shadow-xs"
                title="Publish Now"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
