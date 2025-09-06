"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Camera, Save, Trash2, LogOut } from "lucide-react"
import Link from "next/link"
import { Space_Grotesk } from "next/font/google"
import { useState } from "react"

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] })

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: "John Doe",
    username: "johndoe",
    email: "john.doe@example.com",
    bio: "Product designer passionate about creating intuitive user experiences. Love working with teams to build amazing products.",
    status: "Building the future, one pixel at a time",
  })

  const handleSave = () => {
    setIsEditing(false)
    // Here you would typically save to backend
  }

  return (
    <div className={`min-h-screen bg-background text-foreground ${spaceGrotesk.className}`}>
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                asChild
                variant="outline"
                className="bg-transparent border border-border text-accent hover:bg-muted"
              >
                <Link href="/dashboard">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Link>
              </Button>
              <h1 className="text-xl font-bold tracking-wider">Profile Settings</h1>
            </div>
            <Button variant="outline" className="bg-transparent border border-border text-accent hover:bg-muted">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 max-w-2xl">
        {/* Profile Picture Section */}
        <Card className="bg-card border border-border mb-6">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Profile Picture</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-primary rounded-sm flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-2xl">JD</span>
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-3">
                  Upload a new profile picture. Recommended size: 200x200px
                </p>
                <div className="flex gap-3">
                  <Button className="bg-primary text-primary-foreground hover:opacity-90">
                    <Camera className="w-4 h-4 mr-2" />
                    Upload Photo
                  </Button>
                  <Button variant="outline" className="bg-transparent border border-border text-accent hover:bg-muted">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remove
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Information */}
        <Card className="bg-card border border-border mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-bold">Profile Information</CardTitle>
              {!isEditing ? (
                <Button
                  onClick={() => setIsEditing(true)}
                  className="bg-primary text-primary-foreground hover:opacity-90"
                >
                  Edit Profile
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button onClick={handleSave} className="bg-primary text-primary-foreground hover:opacity-90">
                    <Save className="w-4 h-4 mr-2" />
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
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-muted-foreground">
                  Display Name
                </Label>
                {isEditing ? (
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="mt-1 bg-background border border-border text-foreground focus:border-primary"
                  />
                ) : (
                  <p className="mt-1">{profile.name}</p>
                )}
              </div>
              <div>
                <Label htmlFor="username" className="text-sm font-medium text-muted-foreground">
                  Username
                </Label>
                {isEditing ? (
                  <Input
                    id="username"
                    value={profile.username}
                    onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                    className="mt-1 bg-background border border-border text-foreground focus:border-primary"
                  />
                ) : (
                  <p className="mt-1">@{profile.username}</p>
                )}
              </div>
            </div>
            <div>
              <Label htmlFor="email" className="text-sm font-medium text-muted-foreground">
                Email Address
              </Label>
              {isEditing ? (
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="mt-1 bg-background border border-border text-foreground focus:border-primary"
                />
              ) : (
                <p className="mt-1">{profile.email}</p>
              )}
            </div>
            <div>
              <Label htmlFor="status" className="text-sm font-medium text-muted-foreground">
                Status
              </Label>
              {isEditing ? (
                <Input
                  id="status"
                  value={profile.status}
                  onChange={(e) => setProfile({ ...profile, status: e.target.value })}
                  className="mt-1 bg-background border border-border text-foreground focus:border-primary"
                  placeholder="What's your current status?"
                />
              ) : (
                <p className="mt-1">{profile.status}</p>
              )}
            </div>
            <div>
              <Label htmlFor="bio" className="text-sm font-medium text-muted-foreground">
                Bio
              </Label>
              {isEditing ? (
                <Textarea
                  id="bio"
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className="mt-1 bg-background border border-border text-foreground focus:border-primary resize-none"
                  rows={3}
                  placeholder="Tell us about yourself..."
                />
              ) : (
                <p className="mt-1">{profile.bio}</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Account Settings */}
        <Card className="bg-card border border-border">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Account Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <h4 className="font-medium">Change Password</h4>
                <p className="text-sm text-muted-foreground">Update your account password</p>
              </div>
              <Button variant="outline" className="bg-transparent border border-border text-accent hover:bg-muted">
                Change
              </Button>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <h4 className="font-medium">Two-Factor Authentication</h4>
                <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
              </div>
              <Button variant="outline" className="bg-transparent border border-border text-accent hover:bg-muted">
                Enable
              </Button>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-border pt-4">
              <div>
                <h4 className="font-medium text-red-400">Delete Account</h4>
                <p className="text-sm text-muted-foreground">Permanently delete your account and data</p>
              </div>
              <Button
                variant="outline"
                className="bg-transparent border border-red-500 text-red-400 hover:bg-red-500 hover:text-black"
              >
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
