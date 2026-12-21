import React, { useState } from "react";
import {
  X,
  Copy,
  Check,
  Send,
  Plus,
  Clock,
  Layers,
  Video,
  Image as ImageIcon,
  Sparkles,
  Share2,
  Calendar,
} from "lucide-react";
import { PostItem } from "../types";
import { CarouselSlideViewer } from "./CarouselSlideViewer";
import { VideoReelPlayer } from "./VideoReelPlayer";

interface PostDetailModalProps {
  post: PostItem | null;
  onClose: () => void;
  onQueuePost: (post: PostItem) => void;
  onPublishPost: (post: PostItem) => void;
}

export const PostDetailModal: React.FC<PostDetailModalProps> = ({
  post,
  onClose,
  onQueuePost,
  onPublishPost,
}) => {
  const [copiedCaption, setCopiedCaption] = useState<boolean>(false);

  if (!post) return null;

  const copyCaption = () => {
    const text = `${post.caption}\n\n${(post.hashtags || []).join(" ")}`;
    navigator.clipboard.writeText(text);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div
        id="post-detail-modal"
        className="bg-white border border-slate-200 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col no-scrollbar"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                post.type === "carousel"
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : post.type === "video"
                  ? "bg-sky-50 text-sky-700 border border-sky-200"
                  : "bg-indigo-50 text-indigo-700 border border-indigo-200"
              }`}
            >
              {post.type}
            </span>
            <h3 className="text-base font-extrabold text-slate-900 truncate max-w-md">
              {post.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Content Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Column: Visual Media Display */}
          <div className="md:col-span-6 flex flex-col gap-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Interactive Media Asset Preview
            </span>

            {post.type === "carousel" && post.slides ? (
              <CarouselSlideViewer
                slides={post.slides}
                title={post.title}
                defaultAccentColor="#2563EB"
              />
            ) : post.type === "video" ? (
              <VideoReelPlayer
                title={post.title}
                hookText={post.hookText}
                videoDuration={post.videoDuration}
                soundTrack={post.soundTrack}
                storyboard={post.storyboard}
              />
            ) : (
              <div className="aspect-[4/5] w-full rounded-2xl bg-slate-900 p-8 flex flex-col justify-between border border-slate-800 text-white shadow-md">
                <span className="text-xs font-bold text-blue-400 uppercase">EDITORIAL PHOTO ASSET</span>
                <p className="text-base font-bold leading-snug">"{post.caption.slice(0, 140)}..."</p>
                <span className="text-xs text-slate-400">{post.scheduledTime}</span>
              </div>
            )}
          </div>

          {/* Right Column: Caption, Tags, and Schedule Meta */}
          <div className="md:col-span-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              {/* Timing info */}
              <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span className="font-bold text-slate-800">Optimal Time:</span>
                  <span className="font-mono text-blue-700 font-semibold">{post.scheduledTime || "11:30 AM"}</span>
                </div>
                <span className="text-[10px] uppercase font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-blue-200">
                  {post.status || "Ready"}
                </span>
              </div>

              {/* Caption Box */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Full Caption Blueprint:</span>
                  <button
                    type="button"
                    onClick={copyCaption}
                    className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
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
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 whitespace-pre-line leading-relaxed font-sans max-h-48 overflow-y-auto no-scrollbar">
                  {post.caption}
                </div>
              </div>

              {/* Hashtag list */}
              {post.hashtags && post.hashtags.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-slate-700">Hashtag Strategy (3-Tier):</span>
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto no-scrollbar">
                    {post.hashtags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  onQueuePost(post);
                  onClose();
                }}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-3 rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add to Schedule Queue</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onPublishPost(post);
                  onClose();
                }}
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Publish Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
