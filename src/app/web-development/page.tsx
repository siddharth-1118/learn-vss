import React from "react";
import { Globe } from "lucide-react";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = {
 title: "VSS Web Development Course — HTTP Web Servers & REST APIs",
 description:
    "Learn web development in VSS: create HTTP web servers, routes, JSON API handlers, SQLite database backends, and multi-threaded request processing.",
};

export default function WebDevelopmentPage() {
 return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 font-sans">
      <JsonLd />

      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 text-xs font-semibold rounded-full bg-[var(--accent-soft)] text-[var(--accent)] dark:text-[var(--accent)] border border-[var(--accent)]/40">
          <Globe className="w-3.5 h-3.5" /> VSS Web Development
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
 Backend Web Development in VSS
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
 Build HTTP web servers, JSON REST APIs, and database-backed microservices with zero external framework dependencies.
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 sm:p-8 space-y-4 ">
        <h2 className="text-2xl font-bold text-foreground">1. Creating an HTTP Web Server</h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
 VSS includes a built-in C web server module (<code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-[var(--accent)] dark:text-[var(--accent)]">web</code>). Register routes with{' '}
          <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-[var(--accent)] dark:text-[var(--accent)]">web.route</code> and listen with{' '}
          <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-[var(--accent)] dark:text-[var(--accent)]">web.serve(port)</code>.
        </p>
        <CodeBlock
 filename="web_server.vss"
 code={`include "web"
include "json"

web.route GET "/" task needs req, res
 res.send_html(200, "<h1>Welcome to VSS Web Server</h1>")
finish

web.route GET "/api/health" task needs req, res
 res.send_json(200, json.stringify(map [ "status": "ok", "version": "3.4.0" ]))
finish

say "Server running on http://localhost:8080"
web.serve(8080)`}
 output={`Server running on http://localhost:8080`}
        />
      </div>
    </div>
  );
}
