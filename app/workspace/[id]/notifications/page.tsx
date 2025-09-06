"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Bell } from "lucide-react";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export default function WorkspaceNotificationsPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div
      className={`h-full flex items-center justify-center overflow-hidden ${spaceGrotesk.className} bg-background text-foreground`}
    >
      {/* Main Notifications Area - Centered */}
      <div className="flex-1 flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-center bg-card/60 backdrop-blur flex-shrink-0 h-[73px]">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-primary" />
            <h1 className="text-xl font-bold">Notifications</h1>
          </div>
        </div>

        {/* Centered Content */}
        <div className="flex-1 overflow-hidden flex items-center justify-center">
          <div className="text-center max-w-md mx-auto">
            <div className="text-6xl mb-6">👍</div>
            <div className="space-y-4">
              <p className="text-sm font-medium text-muted-foreground tracking-wider uppercase">
                WE'RE STILL
              </p>
              <h2 className="text-4xl font-bold text-primary leading-tight">
                Building This Feature.
              </h2>
              <div className="space-y-2 text-muted-foreground">
                <p>We are going to launch this feature Very Soon.</p>
                <p>Stay Tuned.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
