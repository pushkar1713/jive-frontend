"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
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
  Volume2,
  UserPlus,
  MessageSquare,
  Bell,
  Home,
  User,
} from "lucide-react";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import { useState, useEffect } from "react";
import MemberSidebar from "@/components/member-sidebar";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

const workspaces = [
  { id: 1, name: "Design Team", image: "/placeholder-bsrcc.png" },
  { id: 2, name: "Frontend Dev", image: "/frontend-workspace-icon.png" },
  { id: 3, name: "Marketing Hub", image: "/marketing-workspace-icon.png" },
];

const workspace = { id: 1, name: "Design Team", members: 12 };
const channels = [
  { id: 1, name: "general", type: "public", unread: 0 },
  { id: 2, name: "design-reviews", type: "public", unread: 3 },
  { id: 3, name: "random", type: "public", unread: 0 },
  { id: 4, name: "leadership", type: "private", unread: 1 },
  { id: 5, name: "voice-chat", type: "voice", unread: 0 },
];
const messages = [
  {
    id: 1,
    user: "Sarah Chen",
    time: "2:34 PM",
    message:
      "Hey team! Just finished the new mockups for the dashboard redesign. What do you think?",
    avatar: "SC",
  },
  {
    id: 2,
    user: "Mike Johnson",
    time: "2:36 PM",
    message:
      "Looking great! The color scheme really pops. Can we try a darker variant too?",
    avatar: "MJ",
  },
  {
    id: 3,
    user: "Alex Rivera",
    time: "2:38 PM",
    message:
      "Agreed with Mike. Also, should we consider the mobile breakpoints?",
    avatar: "AR",
  },
  {
    id: 4,
    user: "Sarah Chen",
    time: "2:40 PM",
    message: "Good point! I'll create mobile versions this afternoon.",
    avatar: "SC",
  },
  {
    id: 5,
    user: "Emma Wilson",
    time: "2:42 PM",
    message:
      "I love the direction we're going with this! The new color palette feels much more modern.",
    avatar: "EW",
  },
  {
    id: 6,
    user: "David Kim",
    time: "2:45 PM",
    message:
      "Quick question - are we maintaining the same grid system or switching to something new?",
    avatar: "DK",
  },
  {
    id: 7,
    user: "Sarah Chen",
    time: "2:47 PM",
    message:
      "Good question David! We're keeping the 12-column grid but with updated spacing tokens.",
    avatar: "SC",
  },
  {
    id: 8,
    user: "Lisa Park",
    time: "2:50 PM",
    message:
      "This looks amazing! Have we considered how this will work with our accessibility requirements?",
    avatar: "LP",
  },
  {
    id: 9,
    user: "Mike Johnson",
    time: "2:52 PM",
    message:
      "Great point Lisa. We should run a contrast check on all the new color combinations.",
    avatar: "MJ",
  },
  {
    id: 10,
    user: "Alex Rivera",
    time: "2:55 PM",
    message:
      "I can help with that! I have the latest WCAG tools set up already.",
    avatar: "AR",
  },
  {
    id: 11,
    user: "Tom Brown",
    time: "2:58 PM",
    message:
      "The typography choices are excellent. Much more readable than our current setup.",
    avatar: "TB",
  },
  {
    id: 12,
    user: "Sarah Chen",
    time: "3:01 PM",
    message:
      "Thanks Tom! We switched to Inter for body text and kept Space Grotesk for headings.",
    avatar: "SC",
  },
  {
    id: 13,
    user: "Emma Wilson",
    time: "3:03 PM",
    message:
      "Should we schedule a design review meeting for next week to go through all the components?",
    avatar: "EW",
  },
  {
    id: 14,
    user: "David Kim",
    time: "3:05 PM",
    message:
      "Absolutely! I'll send out a calendar invite for Tuesday afternoon.",
    avatar: "DK",
  },
  {
    id: 15,
    user: "Lisa Park",
    time: "3:08 PM",
    message:
      "Perfect timing! I should have the accessibility audit completed by then.",
    avatar: "LP",
  },
  {
    id: 16,
    user: "Mike Johnson",
    time: "3:10 PM",
    message: "One more thing - how are we handling the dark mode variants?",
    avatar: "MJ",
  },
  {
    id: 17,
    user: "Sarah Chen",
    time: "3:12 PM",
    message:
      "Great question! I have dark mode mockups ready. The contrast ratios look solid.",
    avatar: "SC",
  },
  {
    id: 18,
    user: "Alex Rivera",
    time: "3:15 PM",
    message:
      "Can't wait to see those! Dark mode is becoming essential for user retention.",
    avatar: "AR",
  },
  {
    id: 19,
    user: "Tom Brown",
    time: "3:18 PM",
    message:
      "Speaking of user retention, have we considered adding some micro-animations?",
    avatar: "TB",
  },
  {
    id: 20,
    user: "Emma Wilson",
    time: "3:20 PM",
    message:
      "Yes! Subtle hover states and transitions would really polish the experience.",
    avatar: "EW",
  },
  {
    id: 21,
    user: "David Kim",
    time: "3:22 PM",
    message: "I can start prototyping some of those interactions in Figma.",
    avatar: "DK",
  },
  {
    id: 22,
    user: "Lisa Park",
    time: "3:25 PM",
    message:
      "Make sure they respect the user's motion preferences! Some users prefer reduced motion.",
    avatar: "LP",
  },
  {
    id: 23,
    user: "Mike Johnson",
    time: "3:27 PM",
    message:
      "Absolutely! We should implement prefers-reduced-motion from the start.",
    avatar: "MJ",
  },
  {
    id: 24,
    user: "Sarah Chen",
    time: "3:30 PM",
    message:
      "This conversation is so valuable! I'm taking notes for our component library documentation.",
    avatar: "SC",
  },
  {
    id: 25,
    user: "Alex Rivera",
    time: "3:32 PM",
    message:
      "Documentation is crucial! Should we create a design system guide alongside the components?",
    avatar: "AR",
  },
];

export default function WorkspacePage({ params }: { params: { id: string } }) {
  const [activeChannel, setActiveChannel] = useState(channels[0]);
  const [message, setMessage] = useState("");
  const [showMemberSidebar, setShowMemberSidebar] = useState(false);

  const currentId = Number(params.id);
  const currentWorkspace = workspaces.find((w) => w.id === currentId) ?? {
    id: currentId,
    name: `Workspace ${currentId}`,
    image: "/placeholder.svg?height=32&width=32",
  };

  // Left rail is fixed-width icon-only; no collapse state needed

  return (
    <div
      className={`h-full flex overflow-hidden ${spaceGrotesk.className} bg-background text-foreground`}
    >
      {/* Channels Sidebar */}
      <div className="w-56 bg-card/80 border-r border-border flex flex-col h-full">
        {/* Workspace Header */}
        <div className="p-4 border-b border-border flex-shrink-0 h-[73px] flex items-center">
          <div className="flex items-center gap-3 w-full">
            <h2 className="font-bold text-lg flex-1">
              {currentWorkspace.name}
            </h2>
            <div className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-md font-medium">
              {workspace.members}
            </div>
          </div>
        </div>

        {/* Channels - Scrollable area */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
                  Channels
                </h3>
                <Button
                  size="sm"
                  className="h-6 w-6 p-0 bg-primary text-primary-foreground hover:opacity-90"
                >
                  <Plus className="w-3 h-3" />
                </Button>
              </div>
              <div className="space-y-1">
                {channels
                  .filter((channel) => channel.type !== "voice")
                  .map((channel) => (
                    <button
                      key={channel.id}
                      onClick={() => setActiveChannel(channel)}
                      className={`w-full flex items-center justify-between p-2 rounded-sm text-left transition-colors ${
                        activeChannel.id === channel.id
                          ? "bg-muted"
                          : "hover:bg-muted text-foreground/80"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {channel.type === "private" ? (
                          <Lock className="w-4 h-4 text-primary" />
                        ) : (
                          <Hash className="w-4 h-4 text-primary" />
                        )}
                        <span className="text-sm">{channel.name}</span>
                      </div>
                      {channel.unread > 0 && (
                        <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full font-bold">
                          {channel.unread}
                        </span>
                      )}
                    </button>
                  ))}
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Bottom section with Voice Chat and Canvas */}
        <div className="border-t border-border flex-shrink-0">
          <div className="p-2 space-y-1">
            <button
              onClick={() =>
                setActiveChannel({
                  id: 999,
                  name: "voice-chat",
                  type: "voice",
                  unread: 0,
                })
              }
              className={`w-full flex items-center gap-3 rounded-md px-2 py-2 hover:bg-muted transition-colors ${
                activeChannel.name === "voice-chat"
                  ? "bg-muted text-foreground"
                  : "text-foreground/80"
              }`}
            >
              <Volume2 className="h-5 w-5" />
              <span className="text-sm font-medium">Voice Chat</span>
            </button>
          </div>

          {/* Canvas section with border-t like user info in workspace sidebar */}
          <div className="p-2 border-t border-border flex-shrink-0">
            <button
              onClick={() =>
                setActiveChannel({
                  id: 998,
                  name: "canvas",
                  type: "canvas",
                  unread: 0,
                })
              }
              className={`w-full flex items-center gap-3 rounded-md p-1 hover:bg-muted transition-colors ${
                activeChannel.name === "canvas"
                  ? "bg-muted text-foreground"
                  : "text-foreground/80"
              }`}
            >
              <MessageSquare className="h-11 w-5" />
              <span className="text-sm font-medium">Canvas</span>
            </button>
          </div>
        </div>
      </div>{" "}
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full">
        {/* Channel Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-card/60 backdrop-blur flex-shrink-0 h-[73px]">
          <div className="flex items-center gap-3">
            {activeChannel.type === "voice" ? (
              <Volume2 className="w-5 h-5 text-primary" />
            ) : activeChannel.type === "canvas" ? (
              <MessageSquare className="w-5 h-5 text-primary" />
            ) : activeChannel.type === "private" ? (
              <Lock className="w-5 h-5 text-primary" />
            ) : (
              <Hash className="w-5 h-5 text-primary" />
            )}
            <h1 className="text-xl font-bold">
              {activeChannel.type === "voice" || activeChannel.type === "canvas"
                ? activeChannel.name.replace("-", " ")
                : activeChannel.name}
            </h1>
            <span className="text-xs text-muted-foreground">
              {activeChannel.type === "private"
                ? "Private channel"
                : activeChannel.type === "voice"
                ? "Voice channel"
                : activeChannel.type === "canvas"
                ? "Canvas channel"
                : "Public channel"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-primary hover:bg-primary/90 border border-primary"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Invite
            </Button>
            <Button
              onClick={() => setShowMemberSidebar(!showMemberSidebar)}
              variant="outline"
              size="sm"
              className="border border-primary bg-card hover:bg-muted text-primary"
              title="Toggle members"
            >
              <Users className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Messages - This is the scrollable area */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            {activeChannel.type === "voice" ||
            activeChannel.type === "canvas" ? (
              <div className="flex-1 flex items-center justify-center h-full p-8">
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
            ) : (
              <div className="p-4 space-y-4">
                {messages.map((msg) => (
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
            )}
          </ScrollArea>
        </div>

        {/* Message Input - Fixed at bottom */}
        {activeChannel.type !== "voice" && activeChannel.type !== "canvas" && (
          <div className="p-4 border-t border-border flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Message #${activeChannel.name}`}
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
        )}
      </div>
      <MemberSidebar
        isOpen={showMemberSidebar}
        onClose={() => setShowMemberSidebar(false)}
        channelName={activeChannel.name}
      />
    </div>
  );
}
