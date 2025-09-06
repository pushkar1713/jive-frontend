"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

type Workspace = {
  id: string
  name: string
  emoji?: string
}

type Props = {
  workspaces?: Workspace[]
}

export default function WorkspaceRail({ workspaces }: Props) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  // Persist collapse state
  useEffect(() => {
    const saved = localStorage.getItem("jive-rail-collapsed")
    if (saved) setCollapsed(saved === "1")
  }, [])
  useEffect(() => {
    localStorage.setItem("jive-rail-collapsed", collapsed ? "1" : "0")
  }, [collapsed])

  // Example placeholder list if none provided (replace with real data later)
  const list = useMemo<Workspace[]>(
    () =>
      workspaces && workspaces.length
        ? workspaces
        : [
            { id: "frontend", name: "Frontend", emoji: "💻" },
            { id: "product", name: "Product", emoji: "📦" },
            { id: "marketing", name: "Marketing", emoji: "📣" },
            { id: "engineering", name: "Engineering", emoji: "🛠️" },
          ],
    [workspaces],
  )

  return (
    <aside
      className={cn(
        "shrink-0 border-r border-border bg-card h-[calc(100dvh-3rem)]", // subtract 3rem for header
        collapsed ? "w-16" : "w-56",
      )}
      aria-label="Workspaces"
    >
      <div className="h-full flex flex-col">
        <div className="px-2 py-2 flex items-center justify-between border-b border-border">
          {!collapsed && (
            <span className="text-xs font-semibold uppercase tracking-wide text-foreground/70">Workspaces</span>
          )}
          <button
            aria-label={collapsed ? "Expand workspaces" : "Collapse workspaces"}
            className="inline-flex items-center justify-center size-8 rounded-md border border-border hover:bg-muted text-foreground"
            onClick={() => setCollapsed((v) => !v)}
          >
            {collapsed ? "›" : "‹"}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto">
          <ul className="p-2 space-y-1">
            {list.map((ws) => {
              const href = `/workspace/${ws.id}`
              const active = pathname?.startsWith(href)
              return (
                <li key={ws.id}>
                  <Link
                    href={href}
                    className={cn(
                      "group flex items-center gap-2 rounded-md px-2 py-2 border border-transparent",
                      "hover:border-border hover:bg-muted transition-colors",
                      active && "border-border bg-muted",
                    )}
                    title={ws.name}
                  >
                    <span className="text-lg">{ws.emoji || "⬤"}</span>
                    {!collapsed && <span className="text-sm font-medium text-foreground">{ws.name}</span>}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="p-2 border-t border-border">
          <Link
            href="/dashboard"
            className={cn(
              "flex items-center justify-center rounded-md px-2 py-2 border border-border",
              "hover:bg-muted text-sm font-medium",
            )}
          >
            {!collapsed ? "All Workspaces" : "🏠"}
          </Link>
        </div>
      </div>
    </aside>
  )
}
