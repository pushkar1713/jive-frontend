"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Upload, Trash2, Shield, Users, Settings, Crown } from "lucide-react";
import { Space_Grotesk } from "next/font/google";
import { useState } from "react";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

// Mock workspace data
const workspaceData = {
  id: 1,
  name: "Design Team",
  description: "Creative collaboration space for UI/UX designers",
  image: "/placeholder.svg?height=120&width=120",
  members: 12,
  channels: 8,
  owner: "John Doe",
  created: "March 15, 2024",
};

export default function ServerProfile({ params }: { params: { id: string } }) {
  const [serverName, setServerName] = useState(workspaceData.name);
  const [serverDescription, setServerDescription] = useState(
    workspaceData.description
  );

  return (
    <div
      className={`h-full flex flex-col bg-background text-foreground ${spaceGrotesk.className} overflow-hidden`}
    >
      {/* Header - Fixed */}
      <header className="border-b border-border flex-shrink-0 h-[73px] flex items-center">
        <div className="px-6">
          <h1 className="text-xl font-bold tracking-wider">Server Settings</h1>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-6 py-8 max-w-4xl pb-20">
          <div className="grid gap-6">
            {/* Server Overview */}
            <Card className="bg-card border border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-primary" />
                  Server Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Server Image */}
                <div className="flex items-start gap-6">
                  <div className="relative">
                    <img
                      src={workspaceData.image || "/placeholder.svg"}
                      alt="Server icon"
                      className="w-24 h-24 rounded-sm object-cover border border-border"
                    />
                    <Button
                      size="sm"
                      className="absolute -bottom-2 -right-2 h-8 w-8 p-0 bg-primary text-primary-foreground hover:opacity-90"
                    >
                      <Upload className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Server Name
                      </label>
                      <Input
                        value={serverName}
                        onChange={(e) => setServerName(e.target.value)}
                        className="bg-card border-border text-foreground focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Description
                      </label>
                      <Textarea
                        value={serverDescription}
                        onChange={(e) => setServerDescription(e.target.value)}
                        className="bg-card border-border text-foreground focus:border-primary resize-none"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>

                {/* Server Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {workspaceData.members}
                    </div>
                    <div className="text-xs text-muted-foreground">Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {workspaceData.channels}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Channels
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">24/7</div>
                    <div className="text-xs text-muted-foreground">Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">5</div>
                    <div className="text-xs text-muted-foreground">Roles</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Server Information */}
            <Card className="bg-card border border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-primary" />
                  Server Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">
                      Server Owner
                    </label>
                    <div className="font-medium">{workspaceData.owner}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">
                      Created
                    </label>
                    <div className="font-medium">{workspaceData.created}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">
                      Server ID
                    </label>
                    <div className="text-muted-foreground font-mono text-sm">
                      {params.id}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">
                      Region
                    </label>
                    <div className="font-medium">US East</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Member Management */}
            <Card className="bg-card border border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Member Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Default Permissions</h4>
                    <p className="text-sm text-muted-foreground">
                      Set default permissions for new members
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="bg-transparent border border-border text-foreground hover:bg-muted"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Manage Roles
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Invite Settings</h4>
                    <p className="text-sm text-muted-foreground">
                      Control who can invite new members
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="bg-transparent border border-border text-foreground hover:bg-muted"
                  >
                    Configure
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="bg-card border border-red-900/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-400">
                  <Trash2 className="w-5 h-5" />
                  Danger Zone
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-red-400">Delete Server</h4>
                    <p className="text-sm text-muted-foreground">
                      Permanently delete this server and all its data
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    className="bg-transparent border border-red-400 text-red-400 hover:bg-red-400 hover:text-black"
                  >
                    Delete Server
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Save Changes */}
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                className="bg-transparent border border-border hover:bg-muted"
              >
                Cancel
              </Button>
              <Button className="bg-primary text-primary-foreground hover:opacity-90">
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
