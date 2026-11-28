"use client";

import React, { useSyncExternalStore } from "react";
import { CheckCircle2, Circle, Award } from "lucide-react";

const STORAGE_KEY = "vss_completed_lessons";
const PROGRESS_EVENT = "vss-progress-updated";

function subscribeProgress(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(PROGRESS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PROGRESS_EVENT, callback);
  };
}

function getCompletedRaw(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) || "[]";
  } catch {
    return "[]";
  }
}

interface ProgressTrackerProps {
  lessonSlug?: string;
  totalLessons?: number;
  completedLessonsCount?: number;
}

export function ProgressTracker({ lessonSlug }: ProgressTrackerProps) {
  const completedRaw = useSyncExternalStore(subscribeProgress, getCompletedRaw, () => "[]");
  const completed: string[] = (() => {
    try {
      const parsed = JSON.parse(completedRaw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  })();

  const toggleLesson = (slug: string) => {
    const updated = completed.includes(slug)
      ? completed.filter((s) => s !== slug)
      : [...completed, slug];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event(PROGRESS_EVENT));
    } catch {
      // localStorage fallback
    }
  };

  const isCompleted = lessonSlug ? completed.includes(lessonSlug) : false;

  return (
    <div className="font-sans">
      {lessonSlug && (
        <button
          type="button"
          onClick={() => toggleLesson(lessonSlug)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
            isCompleted
              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/25"
              : "bg-card hover:bg-muted text-foreground border border-border"
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Lesson Completed</span>
            </>
          ) : (
            <>
              <Circle className="w-4 h-4 text-muted-foreground" />
              <span>Mark Lesson as Completed</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}

export function CourseProgressBar({
  total = 38,
  completedCount = 0,
  label = "Overall Academy Progress",
}: {
  total?: number;
  completedCount?: number;
  label?: string;
}) {
  const completedRaw = useSyncExternalStore(subscribeProgress, getCompletedRaw, () => "[]");
  const completed = (() => {
    try {
      const parsed = JSON.parse(completedRaw);
      return Array.isArray(parsed) ? parsed.length : completedCount;
    } catch {
      return completedCount;
    }
  })();

  const percentage = Math.min(100, Math.round((completed / total) * 100));

  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-3 font-sans shadow-sm">
      <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
        <span className="font-mono text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-wider">
          {label}
        </span>
        <span className="font-mono text-foreground font-semibold">
          {percentage}% ({completed}/{total} lessons completed)
        </span>
      </div>

      <div className="w-full bg-muted h-2.5 rounded-full overflow-hidden border border-border">
        <div
          className="bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500 h-full rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex justify-between items-center text-xs text-muted-foreground">
        <span>
          {completed === 0
            ? "Start with Lesson 1 to track your progress locally in your browser."
            : `${total - completed} lessons remaining in the curriculum.`}
        </span>
        {percentage === 100 && (
          <span className="text-emerald-500 dark:text-emerald-400 font-bold flex items-center gap-1">
            <Award className="w-3.5 h-3.5" /> VSS Master Achieved
          </span>
        )}
      </div>
    </div>
  );
}
