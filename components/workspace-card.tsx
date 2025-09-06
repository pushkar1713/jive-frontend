import Link from "next/link"
import Image from "next/image"
import { ChevronRight } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export type WorkspaceItem = {
  id: string | number
  name: string
  logoUrl?: string
  initials?: string
  membersCount: number
  memberAvatars?: string[]
}

export function WorkspaceCard({ ws }: { ws: WorkspaceItem }) {
  return (
    <Link
      href={`/workspace/${ws.id}`}
      className="flex items-center justify-between gap-3 px-4 py-4 border-b last:border-b-0 hover:bg-muted/50 transition-colors"
      aria-label={`Open ${ws.name}`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative size-9 shrink-0 overflow-hidden rounded-md border bg-card">
          {ws.logoUrl ? (
            <Image src={ws.logoUrl || "/placeholder.svg"} alt={`${ws.name} logo`} fill className="object-cover" />
          ) : (
            <div className="flex size-full items-center justify-center text-sm font-medium">
              {(ws.initials || ws.name.slice(0, 2)).toUpperCase()}
            </div>
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium">{ws.name}</p>
          <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
            <div className="flex -space-x-2">
              {(ws.memberAvatars || []).slice(0, 4).map((src, i) => (
                <Avatar key={`${ws.id}-m-${i}`} className="size-5 ring-2 ring-background">
                  <AvatarImage src={src || "/placeholder.svg"} alt="" />
                  <AvatarFallback />
                </Avatar>
              ))}
            </div>
            <span>{ws.membersCount.toLocaleString()} members</span>
          </div>
        </div>
      </div>
      <ChevronRight className="size-5 text-muted-foreground" />
    </Link>
  )
}
