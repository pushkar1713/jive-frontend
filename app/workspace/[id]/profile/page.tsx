"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Edit3,
  Shield,
  MessageSquare,
  Calendar,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export default function ServerProfile({ params }: { params: { id: string } }) {
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState(
    "Frontend developer passionate about React and modern web technologies. Always happy to help with code reviews and pair programming!"
  );

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  return (
    <div
      className={`h-full flex flex-col bg-background text-foreground ${spaceGrotesk.className} overflow-hidden`}
    >
      {/* Header - Fixed */}
      <header className="border-b border-border flex-shrink-0 h-[73px] flex items-center">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                asChild
                variant="outline"
                className="bg-transparent border border-border text-accent hover:bg-muted"
              >
                <Link href={`/workspace/${params.id}`}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Link>
              </Button>
              <h1 className="text-xl font-bold tracking-wider">
                Server Profile
              </h1>
            </div>
            {!isEditing ? (
              <Button
                onClick={() => setIsEditing(true)}
                className="bg-primary text-primary-foreground hover:opacity-90"
              >
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  onClick={handleSave}
                  className="bg-primary text-primary-foreground hover:opacity-90"
                >
                  Save
                </Button>
                <Button
                  onClick={() => setIsEditing(false)}
                  variant="outline"
                  className="bg-transparent border border-border text-accent hover:bg-muted"
                >
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-6 py-8 max-w-2xl pb-20">
          <Card className="bg-card border border-border mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-20 h-20 bg-primary rounded-sm flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-2xl">
                      JD
                    </span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-card"></div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-1">John Doe</h2>
                  <p className="text-muted-foreground mb-2">@johndoe</p>
                  <div className="inline-flex items-center px-3 py-1 bg-primary text-primary-foreground rounded-sm text-sm font-medium">
                    <Shield className="w-3 h-3 mr-1" />
                    Admin
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border border-border mb-6">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Server Bio</CardTitle>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <Textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="bg-background border border-border text-foreground focus:border-primary resize-none"
                  rows={3}
                  placeholder="Tell others about yourself in this workspace..."
                />
              ) : (
                <p>{bio}</p>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card border border-border">
            <CardHeader>
              <CardTitle className="text-lg font-bold">
                Activity Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Joined</span>
                </div>
                <span className="font-medium">Jan 15, 2024</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Messages Sent</span>
                </div>
                <span className="font-medium">1,247</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Voice Time</span>
                </div>
                <span className="font-medium">42h 18m</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
