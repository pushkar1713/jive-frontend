"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Hash,
  Plus,
  Settings,
  Users,
  Send,
  Smile,
  Paperclip,
  MoreVertical,
  Lock,
  UserPlus,
  MessageSquare,
  Bell,
  Home,
  User,
} from "lucide-react";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import { useState } from "react";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

const workspaces = [
  { id: 1, name: "Design Team", image: "/placeholder-bsrcc.png" },
  { id: 2, name: "Frontend Dev", image: "/frontend-workspace-icon.png" },
  { id: 3, name: "Marketing Hub", image: "/marketing-workspace-icon.png" },
];

const workspace = { id: 1, name: "Design Team", members: 12 };

// Mock DM contacts
const dmContacts = [
  { id: 1, name: "Sarah Chen", avatar: "SC", status: "online", unread: 2 },
  { id: 2, name: "Mike Johnson", avatar: "MJ", status: "away", unread: 0 },
  { id: 3, name: "Alex Rivera", avatar: "AR", status: "online", unread: 1 },
  { id: 4, name: "Emma Wilson", avatar: "EW", status: "offline", unread: 0 },
  { id: 5, name: "David Kim", avatar: "DK", status: "online", unread: 0 },
  { id: 6, name: "Lisa Park", avatar: "LP", status: "away", unread: 3 },
];

// Mock messages for selected DM
const dmMessages = [
  {
    id: 1,
    user: "Sarah Chen",
    time: "2:15 PM",
    message: "Hey! Are you available for a quick design review?",
    avatar: "SC",
  },
  {
    id: 2,
    user: "You",
    time: "2:16 PM",
    message: "Sure! I have a few minutes. What do you need me to look at?",
    avatar: "JD",
  },
  {
    id: 3,
    user: "Sarah Chen",
    time: "2:18 PM",
    message:
      "I just finished the new landing page mockup. Could you check the color contrast and spacing?",
    avatar: "SC",
  },
  {
    id: 4,
    user: "You",
    time: "2:20 PM",
    message: "Of course! Send me the link and I'll take a look right away.",
    avatar: "JD",
  },
];

export default function WorkspaceDMsPage({
  params,
}: {
  params: { id: string };
}) {
  const [activeDM, setActiveDM] = useState(dmContacts[0]);
  const [message, setMessage] = useState("");

  const currentId = Number(params.id);
  const currentWorkspace = workspaces.find((w) => w.id === currentId) ?? {
    id: currentId,
    name: `Workspace ${currentId}`,
    image: "/placeholder.svg?height=32&width=32",
  };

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

  return (
    <div
      className={`h-full flex overflow-hidden ${spaceGrotesk.className} bg-background text-foreground`}
    >
      {/* DMs Sidebar */}
      <div className="w-64 bg-card/80 border-r border-border flex flex-col h-full">
        {/* DMs Header */}
        <div className="p-4 border-b border-border flex-shrink-0 h-[73px] flex items-center">
          <div className="flex items-center gap-3 w-full">
            <MessageSquare className="w-5 h-5 text-primary" />
            <h2 className="font-bold text-lg flex-1">Direct Messages</h2>
            <Button
              size="sm"
              className="h-6 w-6 p-0 bg-primary text-primary-foreground hover:opacity-90"
              title="New DM"
            >
              <Plus className="w-3 h-3" />
            </Button>
          </div>
        </div>

        {/* DM Contacts - Scrollable area */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-2 space-y-1">
              {dmContacts.map((contact) => (
                <button
                  key={contact.id}
                  onClick={() => setActiveDM(contact)}
                  className={`w-full flex items-center gap-3 p-3 rounded-sm text-left transition-colors ${
                    activeDM.id === contact.id
                      ? "bg-muted"
                      : "hover:bg-muted text-foreground/80"
                  }`}
                >
                  <div className="relative">
                    <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center flex-shrink-0">
                      <span className="text-primary-foreground font-bold text-sm">
                        {contact.avatar}
                      </span>
                    </div>
                    <div
                      className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card ${getStatusColor(
                        contact.status
                      )}`}
                    ></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium truncate">
                        {contact.name}
                      </span>
                      {contact.unread > 0 && (
                        <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full font-bold ml-2">
                          {contact.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full">
        {/* Chat Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-card/60 backdrop-blur flex-shrink-0 h-[73px]">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">
                  {activeDM.avatar}
                </span>
              </div>
              <div
                className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card ${getStatusColor(
                  activeDM.status
                )}`}
              ></div>
            </div>
            <div>
              <h1 className="text-lg font-bold">{activeDM.name}</h1>
              <span className="text-xs text-muted-foreground capitalize">
                {activeDM.status}
              </span>
            </div>
          </div>
        </div>

        {/* Messages - This is the scrollable area */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-4">
              {dmMessages.map((msg) => (
                <div key={msg.id} className="flex gap-3">
                  <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground font-bold text-sm">
                      {msg.avatar}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-sm">{msg.user}</span>
                      <span className="text-xs text-muted-foreground">
                        {msg.time}
                      </span>
                    </div>
                    <p className="text-sm">{msg.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Message Input - Fixed at bottom */}
        <div className="p-4 border-t border-border flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Message ${activeDM.name}`}
                className="bg-card border border-border text-foreground placeholder:text-muted-foreground focus:border-primary pr-20"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-primary"
                >
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-primary"
                >
                  <Smile className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <Button className="bg-primary text-primary-foreground hover:opacity-90">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
