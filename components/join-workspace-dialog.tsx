"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function JoinWorkspaceDialog() {
  const [open, setOpen] = React.useState(false)
  const [invite, setInvite] = React.useState("")

  function onJoin(e: React.FormEvent) {
    e.preventDefault()
    // console.log("[v0] Join with", invite)
    // TODO: wire to server action or API
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="rounded-full bg-transparent">
          Join a workspace
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Join a workspace</DialogTitle>
          <DialogDescription>Paste an invite link or enter a code to join your team.</DialogDescription>
        </DialogHeader>
        <form onSubmit={onJoin} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="invite">Invite link or code</Label>
            <Input
              id="invite"
              value={invite}
              onChange={(e) => setInvite(e.target.value)}
              placeholder="https://... or XXXX-XXXX"
              required
            />
          </div>
          <DialogFooter className="gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" className="rounded-full">
              Join
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
