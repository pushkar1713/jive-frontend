"use client";

import { useState } from "react";

interface Member {
  id: number;
  name: string;
  username: string;
  role: string;
  avatar: string;
  status: "online" | "away" | "offline";
}

interface MemberSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  channelName?: string;
}

export default function MemberSidebar({
  isOpen,
  onClose,
  channelName,
}: MemberSidebarProps) {
  const [activeTab, setActiveTab] = useState<"online" | "all">("online");

  const mockMembers: Member[] = [
    {
      id: 1,
      name: "Alex Johnson",
      username: "@alexj",
      role: "Admin",
      avatar: "/diverse-user-avatars.png",
      status: "online",
    },
    {
      id: 2,
      name: "Sarah Chen",
      username: "@sarahc",
      role: "Moderator",
      avatar: "/female-user-avatar.png",
      status: "online",
    },
    {
      id: 3,
      name: "Mike Rodriguez",
      username: "@miker",
      role: "Member",
      avatar: "/male-user-avatar.png",
      status: "away",
    },
    {
      id: 4,
      name: "Emma Wilson",
      username: "@emmaw",
      role: "Member",
      avatar: "/user-avatar-woman.png",
      status: "offline",
    },
    {
      id: 5,
      name: "David Kim",
      username: "@davidk",
      role: "Member",
      avatar: "/asian-user-avatar.png",
      status: "online",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500";
      case "away":
        return "bg-yellow-500";
      case "offline":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  const filteredMembers =
    activeTab === "online"
      ? mockMembers.filter((m) => m.status === "online")
      : mockMembers;

  if (!isOpen) return null;

  return (
    <div className="w-60 bg-card border-l border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-foreground">
            {channelName ? `# ${channelName}` : "Members"}
          </h3>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-muted/50 rounded border border-border">
          <button
            onClick={() => setActiveTab("online")}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-l transition-colors ${
              activeTab === "online"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Online ({mockMembers.filter((m) => m.status === "online").length})
          </button>
          <button
            onClick={() => setActiveTab("all")}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-r transition-colors ${
              activeTab === "all"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All ({mockMembers.length})
          </button>
        </div>
      </div>

      {/* Members List */}
      <div className="flex-1 overflow-y-auto p-2">
        <div className="space-y-1">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="flex items-center gap-3 p-2 rounded hover:bg-muted cursor-pointer transition-colors group"
            >
              <div className="relative">
                <img
                  src={member.avatar || "/placeholder.svg"}
                  alt={member.name}
                  className="w-8 h-8 rounded-full"
                />
                <div
                  className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card ${getStatusColor(
                    member.status
                  )}`}
                ></div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                  {member.name}
                </div>
                {member.role !== "Member" && (
                  <div className="text-xs text-muted-foreground">
                    {member.role}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
