"use client";

import ThemeToggle from "@/components/theme-toggle";
import { Button } from "./ui/button";
import { Github } from "lucide-react";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="w-full border-b bg-background">
      <div className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-wider">JIVE</h1>
          <nav className="flex items-center gap-3">
            <Button
              asChild
              variant="outline"
              className="h-9 px-3 bg-transparent border border-border text-accent hover:bg-muted"
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </a>
            </Button>
            <Button
              asChild
              className="h-9 px-4 bg-primary text-primary-foreground hover:opacity-90"
            >
              <Link href="/signin">Login</Link>
            </Button>
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}
