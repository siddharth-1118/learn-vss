import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { COURSE_MODULES } from "@/lib/vss-courses";
import { CourseProgressBar } from "@/components/learn/ProgressTracker";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = {
  title: "Learn VSS Programming Language — Zero to Architect Academy",
  description:
    "Learn VSS Programming Language from absolute zero knowledge to building real software. Complete visual roadmap, beginner lessons, challenges, and guided project paths.",
};

function cleanLessonTitle(raw: string): string {
  return raw.replace(/`/g, "");
}

function getModuleLessonHref(level: string, slug: string): string {
  if (level === "Beginner") return `/learn/beginner/${slug}`;
  if (level === "Intermediate") return "/learn/intermediate";
  if (level === "Advanced") return "/learn/advanced";
  return "/learn/projects";
}

function getModuleOverviewHref(level: string): string {
  if (level === "Beginner") return "/learn/beginner";
  if (level === "Intermediate") return "/learn/intermediate";
  if (level === "Advanced") return "/learn/advanced";
  return "/learn/projects";
}

export default function LearnMainPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14 font-sans">
      <JsonLd />

      {/* Main Header */}
      <div className="text-center space-y-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 text-xs font-semibold rounded-full bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/30">
          <Sparkles className="w-3.5 h-3.5" /> VSS Academy &amp; Guided Learning Platform
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
          Learn VSS Programming Language
        </h1>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
          Master VSS from your first line of code to concurrent systems, DataFrames, and backend APIs. Designed for both newcomers and seasoned engineers.
        </p>
      </div>

      {/* Entry Point Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="bg-card border-2 border-cyan-500/40 rounded-3xl p-8 space-y-4 shadow-lg flex flex-col justify-between">
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 text-xs font-bold rounded-full bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/30">
              ABSOLUTE BEGINNER PATH
            </span>
            <h2 className="text-2xl font-bold text-foreground">I&apos;ve Never Programmed Before</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              No prior coding experience required. Learn what variables, conditions, and loops do in plain English before building your first VSS scripts.
            </p>
          </div>
          <Link
            href="/learn/from-scratch"
            className="inline-flex items-center justify-center w-full px-5 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-400 hover:from-cyan-400 hover:to-sky-300 text-slate-950 font-bold text-sm transition shadow-md"
          >
            Start from Zero <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>

        <div className="bg-card border border-border rounded-3xl p-8 space-y-4 flex flex-col justify-between shadow-lg">
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 text-xs font-bold rounded-full bg-indigo-500/15 text-indigo-500 dark:text-indigo-300 border border-indigo-500/30">
              EXPERIENCED DEVELOPER PATH
            </span>
            <h2 className="text-2xl font-bold text-foreground">I Already Know Programming</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Coming from Python, C, Go, Java, or Rust? Learn VSS v3.4 syntax, tasks, comprehensions, ARC memory, and OS concurrency in 30 minutes.
            </p>
          </div>
          <Link
            href="/cheatsheet"
            className="inline-flex items-center justify-center w-full px-5 py-3.5 rounded-xl bg-foreground text-background hover:opacity-90 font-bold text-sm transition"
          >
            VSS Syntax Cheat Sheet (30 Mins) <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>

      {/* Progress Tracker Card */}
      <div className="max-w-4xl mx-auto">
        <CourseProgressBar total={38} label="VSS Academy Completion Tracker" />
      </div>

      {/* Visual Learning Roadmap Graph */}
      <div className="bg-card/60 border border-border rounded-3xl p-6 sm:p-10 space-y-8 shadow-lg">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-foreground">Visual VSS Learning Roadmap</h2>
          <p className="text-muted-foreground text-sm">
            Structured progression across 4 progressive modules and 38 curriculum topics
          </p>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto">
          {COURSE_MODULES.map((mod, idx) => (
            <div key={mod.id} className="relative">
              {idx > 0 && (
                <div className="w-0.5 h-6 bg-gradient-to-b from-cyan-500 to-indigo-500 mx-auto -mt-6 mb-2" />
              )}

              <div className="bg-background border border-border rounded-2xl p-6 space-y-4 hover:border-cyan-500/40 transition">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center font-mono text-cyan-600 dark:text-cyan-300 text-sm font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <Link
                        href={getModuleOverviewHref(mod.level)}
                        className="text-lg sm:text-xl font-bold text-foreground hover:text-cyan-500 transition"
                      >
                        {mod.title}
                      </Link>
                      <div className="text-xs text-muted-foreground font-mono">
                        {mod.lessons.length} Topics
                      </div>
                    </div>
                  </div>
                  <Link
                    href={getModuleOverviewHref(mod.level)}
                    className="px-3 py-1 text-xs font-bold rounded-full bg-muted text-cyan-600 dark:text-cyan-300 border border-border hover:border-cyan-500/40 transition shrink-0"
                  >
                    {mod.level} &rarr;
                  </Link>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed">{mod.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono pt-1">
                  {mod.lessons.map((les) => (
                    <Link
                      key={les.slug}
                      href={getModuleLessonHref(mod.level, les.slug)}
                      className="p-2.5 rounded-xl bg-card hover:bg-muted text-foreground/90 hover:text-cyan-600 dark:hover:text-cyan-300 border border-border flex justify-between items-center gap-2 transition"
                    >
                      <span className="truncate">{cleanLessonTitle(les.title)}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
