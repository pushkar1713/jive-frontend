"use client"

import Link from "next/link"

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto w-full max-w-5xl px-6 py-6 text-xs text-muted-foreground flex items-center justify-between">
        <span>© {new Date().getFullYear()} Jive</span>
        <nav className="flex items-center gap-4">
          <Link className="hover:text-foreground" href="/privacy">
            Privacy
          </Link>
          <Link className="hover:text-foreground" href="/terms">
            Terms
          </Link>
          <Link className="hover:text-foreground" href="/contact">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  )
}
