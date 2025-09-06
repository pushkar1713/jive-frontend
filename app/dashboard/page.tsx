"use client"

import Link from "next/link"
import { Space_Grotesk } from "next/font/google"
import { Button } from "@/components/ui/button"
import { WorkspaceCard, type WorkspaceItem } from "@/components/workspace-card"
import { JoinWorkspaceDialog } from "@/components/join-workspace-dialog"

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] })

const workspaces: WorkspaceItem[] = [
  {
    id: 1,
    name: "Cloud Native Computing Foundation",
    logoUrl: "/frontend-workspace-icon.png",
    membersCount: 136425,
    memberAvatars: ["/member-1.png", "/member-2.png", "/member-3.png", "/member-4.png"],
  },
  {
    id: 2,
    name: "Metakgp",
    logoUrl: "/marketing-workspace-icon.png",
    membersCount: 1940,
    memberAvatars: ["/member-5.png", "/member-6.png", "/member-3.png", "/member-2.png"],
  },
  {
    id: 3,
    name: "Pushkar's Space",
    logoUrl: "/product-team-workspace-icon.png",
    membersCount: 1,
    memberAvatars: ["/member-1.png"],
  },
]

export default function Dashboard() {
  const email = "user@example.com"

  return (
    <div className={`min-h-screen bg-background text-foreground ${spaceGrotesk.className} flex flex-col`}>
      {/* header/footer are provided globally via layout */}
      <main className="mx-auto max-w-2xl px-6 py-10 md:py-14 flex-1">
        <h1 className="text-center text-3xl md:text-5xl font-extrabold tracking-tight text-balance">
          Welcome back! You look nice today.
        </h1>
        <p className="mt-2 text-center text-muted-foreground">
          Choose a workspace below to get back to working with your team.
        </p>

        <div className="mt-10">
          <p className="text-base font-semibold">Ready to launch</p>
          <p className="text-muted-foreground">{email}</p>
        </div>

        <div className="mt-4 rounded-xl border border-border bg-card shadow-sm overflow-hidden">
          {workspaces.map((ws) => (
            <WorkspaceCard key={ws.id} ws={ws} />
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-border bg-primary/5 p-4 md:p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-muted" aria-hidden />
            <p className="text-sm text-pretty">Want to use this app with a different team?</p>
          </div>

          <div className="flex items-center gap-2">
            <JoinWorkspaceDialog />
            <Link href="/create-workspace" className="shrink-0">
              <Button variant="outline" className="rounded-full bg-transparent">
                Create another workspace
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          Not seeing your workspace?{" "}
          <Link href="/signup" className="underline underline-offset-4 hover:text-foreground">
            Try a different email address
          </Link>
        </div>
      </main>
    </div>
  )
}
