import React, { useState, useEffect, useCallback, useRef } from "react";
import { AutopilotLog, PostItem } from "../types";

interface UseAutoPublishSchedulerOptions {
  autopilotActive: boolean;
  scheduledQueue: PostItem[];
  setScheduledQueue: React.Dispatch<React.SetStateAction<PostItem[]>>;
  setAutopilotLogs: React.Dispatch<React.SetStateAction<AutopilotLog[]>>;
  onAutoPublished: (post: PostItem) => void;
  defaultIntervalSeconds?: number;
}

export function useAutoPublishScheduler({
  autopilotActive,
  scheduledQueue,
  setScheduledQueue,
  setAutopilotLogs,
  onAutoPublished,
  defaultIntervalSeconds = 15,
}: UseAutoPublishSchedulerOptions) {
  const [intervalSeconds, setIntervalSeconds] = useState<number>(defaultIntervalSeconds);
  const [countdown, setCountdown] = useState<number>(defaultIntervalSeconds);
  const [lastPublishedPost, setLastPublishedPost] = useState<PostItem | null>(null);
  const [totalAutoPublished, setTotalAutoPublished] = useState<number>(0);

  const isProcessingRef = useRef<boolean>(false);
  const scheduledQueueRef = useRef(scheduledQueue);
  scheduledQueueRef.current = scheduledQueue;
  const onAutoPublishedRef = useRef(onAutoPublished);
  onAutoPublishedRef.current = onAutoPublished;
  const intervalSecondsRef = useRef(intervalSeconds);
  intervalSecondsRef.current = intervalSeconds;

  const pendingPosts = scheduledQueue.filter(
    (p) => p.status === "scheduled" || !p.status
  );
  const nextUpPost = pendingPosts[0] || null;

  // Stable publish handler with lock protection and guaranteed unique IDs
  const publishNextInQueue = useCallback(() => {
    if (isProcessingRef.current) return;

    const currentPending = scheduledQueueRef.current.filter(
      (p) => p.status === "scheduled" || !p.status
    );
    if (currentPending.length === 0) return;

    isProcessingRef.current = true;
    const targetPost = currentPending[0];

    // Update the queue state: flip target post to published
    setScheduledQueue((prev) =>
      prev.map((item) =>
        item.id === targetPost.id ? { ...item, status: "published" } : item
      )
    );

    const platforms = targetPost.targetPlatforms || ["Instagram", "TikTok", "X"];
    const timestamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    const uniqueLogId = `auto-log-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const newLog: AutopilotLog = {
      id: uniqueLogId,
      timestamp,
      type: "dispatch",
      message: `[Auto-Published Hook] "${targetPost.title}" successfully pushed to ${platforms.join(", ")}.`,
    };

    setAutopilotLogs((prev) => [newLog, ...prev]);
    setLastPublishedPost(targetPost);
    setTotalAutoPublished((c) => c + 1);

    // Call notification / toast callback
    onAutoPublishedRef.current(targetPost);

    // Reset countdown
    setCountdown(intervalSecondsRef.current);

    // Release lock after delay to prevent double-firing
    setTimeout(() => {
      isProcessingRef.current = false;
    }, 400);
  }, [setScheduledQueue, setAutopilotLogs]);

  // Main countdown timer loop
  useEffect(() => {
    if (!autopilotActive || pendingPosts.length === 0) {
      setCountdown(intervalSeconds);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Trigger dispatch cleanly outside state updater function
          setTimeout(() => {
            publishNextInQueue();
          }, 0);
          return intervalSeconds;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [autopilotActive, pendingPosts.length, intervalSeconds, publishNextInQueue]);

  return {
    countdown,
    intervalSeconds,
    setIntervalSeconds,
    nextUpPost,
    pendingCount: pendingPosts.length,
    totalAutoPublished,
    lastPublishedPost,
    publishNextInQueue,
  };
}
