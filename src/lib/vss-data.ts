export interface SearchItem {
  id: string;
  title: string;
  category: 'Docs' | 'Standard Library' | 'Examples' | 'Projects' | 'Compiler' | 'Version' | 'General' | 'Learn';
  url: string;
  description: string;
  keywords: string[];
}

export interface VersionInfo {
  version: string;
  name: string;
  status: 'Latest' | 'Stable' | 'Legacy';
  releaseDate: string;
  highlights: string[];
  docUrl: string;
}

export interface CreatorProfile {
  name: string;
  handle: string;
  role: string;
  bio: string;
  photoUrl: string;
  photoAlt: string;
  githubUrl: string;
  repoUrl: string;
  releasesUrl: string;
  linkedinUrl: string;
  vscodeExtUrl: string;
  wingetPackage: string;
  milestones: { year: string; event: string }[];
}

export const VSS_CREATOR: CreatorProfile = {
  name: "Vooka Sai Siddharth",
  handle: "siddharth-1118",
  role: "Creator, Inventor & Lead Compiler Architect of VSS",
  bio: "Vooka Sai Siddharth created the VSS (Very Simple Syntax) Programming Language to provide a readable, English-like general-purpose language compiled in pure C with Automatic Reference Counting (ARC), Python-level library parity, and native OS worker-thread concurrency.",
  photoUrl: "/sai-siddharth.jpg",
  photoAlt: "Vooka Sai Siddharth — Creator of VSS Programming Language",
  githubUrl: "https://github.com/siddharth-1118",
  repoUrl: "https://github.com/siddharth-1118/vss-language",
  releasesUrl: "https://github.com/siddharth-1118/vss-language/releases",
  linkedinUrl: "https://www.linkedin.com/in/vooka-sai-siddharth",
  vscodeExtUrl: "https://marketplace.visualstudio.com/items?itemName=saisiddharth.vss-language",
  wingetPackage: "VSS.VSS",
  milestones: [
    { year: "2024", event: "Designed the initial VSS language spec & baseline C interpreter." },
    { year: "2025", event: "Released VSS 2.2.2 with WinGet package (VSS.VSS) and official VS Code extension." },
    { year: "2026 (Q1)", event: "Engineered VSS 3.0.0 — 35+ standard modules, SQLite ORM, HTTP server/client, and Webview GUI." },
    { year: "2026 (Q3)", event: "Engineered VSS 3.1.0 — native OS worker-thread concurrency (tasks, await, channels, mutexes, parallel loops, lock-free atomics)." },
    { year: "2026 (Q4)", event: "Shipped VSS 3.4.0 — DataFrames, Autograd, Statistics, Vector Embeddings, HTML DOM, Lockfiles, List & Map Comprehensions, and in / not in membership." }
  ]
};

export const VSS_VERSIONS: VersionInfo[] = [
  {
    version: "v3.4",
    name: "VSS 3.4.0 (Python Parity & AI/Data)",
    status: "Latest",
    releaseDate: "November 2026",
    docUrl: "/docs",
    highlights: [
      "List & Map Comprehensions (`[ x * x each x in nums when cond ]`)",
      "Membership Operators (`in` / `not in`) and Indexed Item Assignment",
      "Tabular DataFrames, Reverse-Mode Autograd DAGs & Vector Embeddings",
      "Statistical Distributions, HTML DOM Parser & Cryptographic Lockfiles",
      "Cross-platform C11 builds with Compiler Explorer JSON pipeline"
    ]
  },
  {
    version: "v3.1",
    name: "VSS 3.1.0 (Concurrency Engine)",
    status: "Stable",
    releaseDate: "September 2026",
    docUrl: "/docs/v3-1",
    highlights: [
      "OS Worker Thread Pool & `start task(...)` / `await` execution",
      "Parallel Iteration: `parallel item in list`",
      "Message Passing Channels: `channel_create`, `channel_send`, `channel_recv`",
      "Block-scoped Mutexes & Lock-free Atomic Primitives"
    ]
  },
  {
    version: "v3.0",
    name: "VSS 3.0.0 (General-Purpose Core)",
    status: "Stable",
    releaseDate: "March 2026",
    docUrl: "/capabilities",
    highlights: [
      "General-purpose capability parity with Python, C, and Go workflows",
      "Interactive Stdin (`ask`), Exception Trapping (`attempt` / `rescue`)",
      "Native SQLite 3 Integration, HTTP Server & Native WebView GUI"
    ]
  },
  {
    version: "v2.2.2",
    name: "VSS 2.2.2 (Foundation)",
    status: "Legacy",
    releaseDate: "2025",
    docUrl: "/language",
    highlights: [
      "WinGet distribution (`winget install VSS.VSS`) & VS Code Extension",
      "Bytecode Stack VM with Automatic Reference Counting (ARC)",
      "Shapes OOP, Pattern Matching (`choose`), and Lexical Closures"
    ]
  }
];

export const SEARCH_INDEX: SearchItem[] = [
  {
    id: "learn-vss-academy",
    title: "Learn VSS Academy — Zero to Architect",
    category: "Learn",
    url: "/learn",
    description: "Structured roadmap covering fundamentals, collections, OOP, databases, web servers, and OS concurrency.",
    keywords: ["learn", "academy", "course", "tutorial", "zero", "roadmap", "lessons"]
  },
  {
    id: "cloud-ide-deploy",
    title: "VSS Cloud Playground & App Deployer",
    category: "Compiler",
    url: "/deploy",
    description: "Interactive browser editor to test VSS templates, inspect simulated execution output, and preview live demo endpoints.",
    keywords: ["ide", "playground", "deploy", "run", "editor", "sandbox", "webserver", "dataframe"]
  },
  {
    id: "capabilities-parity",
    title: "VSS 3.4 Capabilities & Python Parity Matrix",
    category: "Standard Library",
    url: "/capabilities",
    description: "Explore DataFrames, Autograd, Linear Algebra, Plotting, Web APIs, Comprehensions, and DevFusion 4.0 Smart Campus.",
    keywords: ["capabilities", "python", "dataframe", "autograd", "matrix", "plot", "comprehension", "parity"]
  },
  {
    id: "vss-cheatsheet",
    title: "VSS Syntax Cheat Sheet (30-Min Fast Track)",
    category: "Learn",
    url: "/cheatsheet",
    description: "Concise syntax reference for experienced developers moving from Python, C, Go, Java, or Rust.",
    keywords: ["cheatsheet", "cheat sheet", "syntax", "quickstart", "fast", "variables", "loops"]
  },
  {
    id: "install-guide",
    title: "Install VSS CLI (Windows, Linux, macOS)",
    category: "Docs",
    url: "/install",
    description: "Install via WinGet (`winget install VSS.VSS`), GitHub release binaries, or compile cleanly from C11 source.",
    keywords: ["install", "winget", "windows", "linux", "macos", "download", "gcc", "make", "msvc"]
  },
  {
    id: "getting-started",
    title: "Getting Started with VSS",
    category: "Docs",
    url: "/getting-started",
    description: "Write, compile, and run your first VSS program in under 5 minutes.",
    keywords: ["getting started", "tutorial", "hello world", "first program", "quickstart"]
  },
  {
    id: "vss-3-1-concurrency",
    title: "VSS Concurrency & Parallel Engine (OS Threads)",
    category: "Docs",
    url: "/docs/v3-1",
    description: "Master background tasks, worker thread pools, channels, mutexes, atomics, and parallel loops.",
    keywords: ["concurrency", "tasks", "start", "await", "channel", "mutex", "atomic", "parallel", "threads"]
  },
  {
    id: "language-spec",
    title: "VSS Language Grammar & Syntax Manual",
    category: "Docs",
    url: "/language",
    description: "Formal grammar rules for declarations, conditionals, pattern matching, loops, comprehensions, and concurrency.",
    keywords: ["grammar", "spec", "specification", "keywords", "syntax", "manual"]
  },
  {
    id: "dsa-course",
    title: "Data Structures & Algorithms in VSS",
    category: "Examples",
    url: "/dsa",
    description: "Arrays, strings, binary search, sorting algorithms, stacks, queues, trees, and time/space complexity.",
    keywords: ["dsa", "algorithms", "data structures", "sorting", "search", "complexity"]
  },
  {
    id: "programs-library",
    title: "VSS Programs & Code Examples Library",
    category: "Examples",
    url: "/programs",
    description: "Browse runnable VSS snippets covering collections, strings, algorithms, and standard modules.",
    keywords: ["programs", "examples", "snippets", "code", "library"]
  },
  {
    id: "database-sqlite",
    title: "SQLite 3 & Database Persistence in VSS",
    category: "Standard Library",
    url: "/database",
    description: "Open SQLite databases, execute SQL queries, and work with persistent tables in native VSS.",
    keywords: ["database", "sqlite", "sql", "orm", "storage"]
  },
  {
    id: "web-dev-server",
    title: "HTTP Web Servers & REST APIs in VSS",
    category: "Standard Library",
    url: "/web-development",
    description: "Create route handlers, JSON endpoints, and multi-threaded HTTP services using built-in web modules.",
    keywords: ["web", "http", "server", "api", "json", "rest"]
  },
  {
    id: "learn-from-scratch",
    title: "Absolute Beginner Path — Never Programmed Before",
    category: "Learn",
    url: "/learn/from-scratch",
    description: "Plain-English introduction to code, variables, conditions, and loops before Lesson 1.",
    keywords: ["never programmed before", "what is code", "what is variable", "beginner", "from zero"]
  },
  {
    id: "creator-vooka-sai-siddharth",
    title: "Creator of VSS — Vooka Sai Siddharth",
    category: "General",
    url: "/creator",
    description: "Official creator profile, language milestones, GitHub, and VS Code extension attribution.",
    keywords: ["creator", "inventor", "author", "vooka", "sai", "siddharth", "who created vss"]
  }
];
