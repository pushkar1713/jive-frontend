"use client";

import { Button } from "@/components/ui/button";
import {
  MessageSquare,
  Users,
  Zap,
  Shield,
  Cannabis as Canvas,
  Mic,
  Github,
} from "lucide-react";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import ThemeToggle from "@/components/theme-toggle"; // add local toggle in page header
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export default function LandingPage() {
  return (
    <div
      className={`min-h-screen bg-background text-foreground ${spaceGrotesk.className}`}
    >
      {/* Header */}
      {/* <header className="border-b border-border">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold tracking-wider">JIVE</h1>
            <nav className="flex items-center gap-3">
              <Button
                asChild
                variant="outline"
                className="h-9 px-3 bg-transparent border border-border text-accent hover:bg-muted"
              >
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  GitHub
                </a>
              </Button>
              <Button asChild className="h-9 px-4 bg-primary text-primary-foreground hover:opacity-90">
                <Link href="/signin">Login</Link>
              </Button>
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header> */}

      {/* Hero */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black tracking-tight">
            Team chat for focused work.
          </h2>
          <p className="mt-5 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
            Workspaces, channels, and voice — in one place.
          </p>
          <div className="mt-10 flex flex-col md:flex-row gap-3 justify-center">
            <Button
              asChild
              className="h-11 px-8 bg-primary text-primary-foreground hover:opacity-90"
            >
              <Link href="/signup">Get started</Link>
            </Button>
            <Button
              variant="outline"
              className="h-11 px-8 bg-transparent border border-border text-accent hover:bg-muted"
            >
              Watch demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 bg-muted">
        <div className="container mx-auto">
          <h3 className="text-3xl md:text-4xl font-black text-center mb-10">
            Built for teams that move fast
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {[
              {
                icon: MessageSquare,
                title: "Channels",
                desc: "Organize conversation by topic. Public or private.",
              },
              {
                icon: Users,
                title: "Workspaces",
                desc: "Separate spaces for projects, teams, or departments.",
              },
              {
                icon: Zap,
                title: "DMs",
                desc: "Direct messages between workspace members.",
              },
              {
                icon: Canvas,
                title: "Canvas",
                desc: "Shared whiteboard for ideas and notes.",
              },
              {
                icon: Shield,
                title: "Admin + Mods",
                desc: "Role-based access and moderation.",
              },
              {
                icon: Mic,
                title: "Voice",
                desc: "Real-time audio rooms for quick syncs.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="border border-border p-6 bg-card rounded-sm h-full flex flex-col"
              >
                <Icon className="w-8 h-8 text-primary mb-4" />
                <h4 className="text-lg font-bold mb-2">{title}</h4>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* 
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xs text-muted-foreground">© 2025 JIVE</p>
        </div>
      </footer> */}
    </div>
  );
}
