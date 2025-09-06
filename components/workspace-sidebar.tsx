"use client";

import { Home, MessageSquare, Bell, User, Plus, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function WorkspaceSidebar() {
  const pathname = usePathname();
  const workspaceId = pathname.split("/")[2]; // Extract workspace ID from path

  // Helper function to check if a route is active
  const isActive = (route: string) => {
    if (route === `/workspace/${workspaceId}`) {
      return pathname === route;
    }
    return pathname.startsWith(route);
  };

  return (
    <div className="w-48 bg-card border-r border-border flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 border-b border-border flex-shrink-0 h-[73px] flex items-center">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-white text-sm font-bold">J</span>
        </div>
      </div>

      {/* Top Navigation */}
      <div className="p-2 space-y-1">
        {/* Home */}
        {workspaceId && (
          <Link href={`/workspace/${workspaceId}`}>
            <div
              className={`flex items-center gap-3 rounded-md px-2 py-2 hover:bg-muted transition-colors ${
                isActive(`/workspace/${workspaceId}`)
                  ? "bg-muted text-foreground"
                  : "text-foreground/80"
              }`}
            >
              <Home className="h-5 w-5" />
              <span className="text-sm font-medium">Home</span>
            </div>
          </Link>
        )}

        {/* DMs */}
        {workspaceId && (
          <Link href={`/workspace/${workspaceId}/dms`}>
            <div
              className={`flex items-center gap-3 rounded-md px-2 py-2 hover:bg-muted transition-colors ${
                isActive(`/workspace/${workspaceId}/dms`)
                  ? "bg-muted text-foreground"
                  : "text-foreground/80"
              }`}
            >
              <MessageSquare className="h-5 w-5" />
              <span className="text-sm font-medium">DMs</span>
            </div>
          </Link>
        )}

        {/* Activity */}
        {workspaceId && (
          <Link href={`/workspace/${workspaceId}/notifications`}>
            <div
              className={`flex items-center gap-3 rounded-md px-2 py-2 hover:bg-muted transition-colors ${
                isActive(`/workspace/${workspaceId}/notifications`)
                  ? "bg-muted text-foreground"
                  : "text-foreground/80"
              }`}
            >
              <Bell className="h-5 w-5" />
              <span className="text-sm font-medium">Activity</span>
            </div>
          </Link>
        )}

        {/* Settings */}
        {workspaceId && (
          <Link href={`/workspace/${workspaceId}/settings`}>
            <div
              className={`flex items-center gap-3 rounded-md px-2 py-2 hover:bg-muted transition-colors ${
                isActive(`/workspace/${workspaceId}/settings`)
                  ? "bg-muted text-foreground"
                  : "text-foreground/80"
              }`}
            >
              <Settings className="h-5 w-5" />
              <span className="text-sm font-medium">Settings</span>
            </div>
          </Link>
        )}
      </div>

      {/* Spacer to push bottom items down */}
      <div className="flex-1"></div>

      {/* Bottom section with Create, Profile, and User Info */}
      <div className="border-t border-border flex-shrink-0">
        <div className="p-2 space-y-1">
          <div className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-muted">
            <Plus className="h-5 w-5" />
            <span className="text-sm font-medium">Create</span>
          </div>
        </div>

        {/* User Info */}
        <div className="p-3 border-t border-border flex-shrink-0">
          {workspaceId && (
            <Link href={`/workspace/${workspaceId}/profile`}>
              <div
                className={`flex items-center gap-3 rounded-md p-1 hover:bg-muted transition-colors ${
                  isActive(`/workspace/${workspaceId}/profile`)
                    ? "bg-muted"
                    : ""
                }`}
              >
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">
                    JD
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">John Doe</p>
                  <p className="text-xs text-muted-foreground">Online</p>
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
