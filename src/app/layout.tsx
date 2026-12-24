import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
 variable: "--font-inter",
 subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
 variable: "--font-mono",
 subsets: ["latin"],
});

export const metadata: Metadata = {
 metadataBase: new URL("https://learn-vss.vercel.app"),
 title: {
 default: "VSS Programming Language — Very Simple Syntax (v3.4)",
 template: "%s | VSS Programming Language",
  },
 description:
    "Official website, interactive playground, and documentation platform for VSS (Very Simple Syntax) v3.4 created by Vooka Sai Siddharth. C-compiled bytecode VM, ARC memory, OS worker threads, DataFrames, Autograd, and comprehensions.",
 keywords: [
    "VSS",
    "Very Simple Syntax",
    "VSS 3.4",
    "Vooka Sai Siddharth",
    "Sai Siddharth",
    "siddharth-1118",
    "Programming Language",
    "C Compiler",
    "ARC Memory",
    "Concurrency",
    "Worker Threads",
    "WinGet VSS.VSS",
 ],
 authors: [{ name: "Vooka Sai Siddharth", url: "https://github.com/siddharth-1118" }],
 openGraph: {
 title: "VSS Programming Language — The Power of C with the Simplicity of English",
 description:
      "Learn VSS v3.4: English-like syntax, C11 VM speed, ARC memory management, OS worker threads, list/map comprehensions, DataFrames, SQLite, and built-in web servers.",
 url: "https://learn-vss.vercel.app",
 siteName: "VSS Programming Language",
 type: "website",
  },
 verification: {
 google: "googlee4776157d45cbccf",
  },
};

export default function RootLayout({
 children,
}: {
 children: React.ReactNode;
}) {
 return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
 className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen flex flex-col bg-background text-foreground font-sans antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
