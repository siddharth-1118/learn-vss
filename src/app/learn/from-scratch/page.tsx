import React from "react";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = {
 title: "I've Never Programmed Before — Absolute Beginner Concepts",
 description:
    "Learn what programming is, what code does, how variables store values, and how computers execute commands before writing your first VSS code.",
};

const CONCEPTS = [
  {
 title: "1. What is Code?",
 desc: (
      <>
 Code is a written set of step-by-step instructions humans give to computers to perform calculations, store information, show graphics, or run web apps.
      </>
    ),
  },
  {
 title: "2. What is a Programming Language?",
 desc: (
      <>
 Computers only execute binary machine instructions. A programming language like VSS lets humans write readable English statements, which the VSS compiler turns into fast bytecode.
      </>
    ),
  },
  {
 title: "3. What is a Variable?",
 desc: (
      <>
 A variable is a labeled box in computer memory. You give it a name such as <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-[var(--accent)] dark:text-[var(--accent)]">age</code> and store a value inside it with{' '}
        <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-[var(--accent)] dark:text-[var(--accent)]">make age becomes 20</code>.
      </>
    ),
  },
  {
 title: "4. What is a Condition?",
 desc: (
      <>
 A condition lets your program make decisions — for example, checking if a user is 18 or older using{' '}
        <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-[var(--accent)] dark:text-[var(--accent)]">when age at_least 18 ... otherwise ... finish</code>.
      </>
    ),
  },
  {
 title: "5. What is a Loop?",
 desc: (
      <>
 A loop repeats an action automatically without rewriting the same lines. In VSS, you write{' '}
        <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-[var(--accent)] dark:text-[var(--accent)]">repeat i through 1 to 5 ... finish</code>.
      </>
    ),
  },
];

export default function FromScratchPage() {
 return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 font-sans">
      <JsonLd />

      <div className="space-y-4 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 text-xs font-semibold rounded-full bg-[var(--accent-soft)] text-[var(--accent)] dark:text-[var(--accent)] border border-[var(--accent)]/40">
          <BookOpen className="w-3.5 h-3.5" /> Absolute Zero Entry Path
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">
 I&apos;ve Never Programmed Before
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
 Welcome! Before writing any code, let&apos;s understand the five core ideas of programming in plain English.
        </p>
      </div>

      <div className="space-y-4">
        {CONCEPTS.map((c) => (
          <div key={c.title} className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-2 shadow-sm">
            <h2 className="text-xl font-bold text-foreground">{c.title}</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-[var(--accent)]/40 rounded-xl p-8 text-center space-y-4 ">
        <h2 className="text-2xl font-bold text-foreground">Ready to Write Your First Line of VSS Code?</h2>
        <p className="text-muted-foreground text-sm">Now that the core concepts click, start Lesson 1 of the Beginner Course.</p>
        <Link
 href="/learn/beginner/01-what-is-vss"
 className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-foreground text-background hover:opacity-90 font-bold text-sm transition"
        >
 Start Lesson 1: What is VSS? <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>
    </div>
  );
}
