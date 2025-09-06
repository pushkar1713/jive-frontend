"use client"

import { usePathname } from "next/navigation"
import type React from "react"
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"

export default function AppFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isWorkspace = pathname?.startsWith("/workspace")

  if (isWorkspace) {
    // Workspaces render their own TopBar with search
    return <>{children}</>
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}
