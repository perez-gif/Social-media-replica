import React from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  Send,
  Plus,
  Layers,
  Video,
  Image as ImageIcon,
  CheckCircle2,
  Trash2,
} from "lucide-react";
import { PostItem } from "../types";

interface ScheduleCalendarViewProps {
  scheduledPosts: PostItem[];
  onSelectPost: (post: PostItem) => void;
  onPublishPost: (post: PostItem) => void;
  onRemovePost: (postId: string) => void;
}

export const ScheduleCalendarView: React.FC<ScheduleCalendarViewProps> = ({
  scheduledPosts,
  onSelectPost,
  onPublishPost,
  onRemovePost,
}) => {
  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  return (
    <div id="schedule-calendar-view" className="flex flex-col gap-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 rounded-2xl p-6 sm:p-7 text-white shadow-xl shadow-blue-500/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="h-11 w-11 rounded-xl bg-white/20 border border-white/30 backdrop-blur-md flex items-center justify-center text-white shadow-md">
              <CalendarIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-tight">
                Scheduled Autopilot Queue & Timeline
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 mt-0.5">
                Multi-channel synchronization timeline optimized for high-traffic audience windows.
              </p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-2 self-start sm:self-auto font-semibold">
            <span>Total Queued:</span>
            <span className="bg-white text-blue-700 px-2 py-0.5 rounded font-black">
              {scheduledPosts.length}
            </span>
          </div>
        </div>
      </div>

      {/* Week Calendar Column Grid (Blue and White) */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
        {daysOfWeek.map((day, dIdx) => {
          const postsOnDay = scheduledPosts.filter((p) =>
            p.scheduledTime?.toLowerCase().includes(day.toLowerCase())
          );

          return (
            <div
              key={day}
              className="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col gap-3 min-h-[300px] shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                  {day.slice(0, 3)}
                </span>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                  {postsOnDay.length}
                </span>
              </div>

              <div className="flex flex-col gap-2.5 flex-1">
                {postsOnDay.length === 0 ? (
                  <div className="text-[11px] text-slate-400 text-center my-auto py-8">
                    No posts
                  </div>
                ) : (
                  postsOnDay.map((post) => (
                    <div
                      key={post.id}
                      onClick={() => onSelectPost(post)}
                      className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/80 hover:bg-blue-50/80 hover:border-blue-300 transition-all cursor-pointer flex flex-col gap-1.5 text-xs group"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                            post.type === "carousel"
                              ? "bg-blue-600 text-white"
                              : post.type === "video"
                              ? "bg-sky-600 text-white"
                              : "bg-indigo-600 text-white"
                          }`}
                        >
                          {post.type}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemovePost(post.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition-opacity"
                          title="Remove from queue"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="font-bold text-slate-900 line-clamp-2 leading-tight">
                        {post.title}
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-200/50">
                        <span className="font-mono">{post.scheduledTime?.split(" at ")[1] || "12:00 PM"}</span>
                        <span className="font-bold text-blue-600">
                          {post.status === "published" ? "✓ Done" : "Queued"}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
