export default function WorkspaceMembers({ params }: { params: { id: string } }) {
  const mockMembers = [
    {
      id: 1,
      name: "Alex Johnson",
      username: "@alexj",
      role: "Admin",
      avatar: "/diverse-user-avatars.png",
      status: "online",
      joinedAt: "2024-01-15",
    },
    {
      id: 2,
      name: "Sarah Chen",
      username: "@sarahc",
      role: "Moderator",
      avatar: "/female-user-avatar.png",
      status: "online",
      joinedAt: "2024-01-20",
    },
    {
      id: 3,
      name: "Mike Rodriguez",
      username: "@miker",
      role: "Member",
      avatar: "/male-user-avatar.png",
      status: "away",
      joinedAt: "2024-02-01",
    },
    {
      id: 4,
      name: "Emma Wilson",
      username: "@emmaw",
      role: "Member",
      avatar: "/user-avatar-woman.png",
      status: "offline",
      joinedAt: "2024-02-10",
    },
    {
      id: 5,
      name: "David Kim",
      username: "@davidk",
      role: "Member",
      avatar: "/asian-user-avatar.png",
      status: "online",
      joinedAt: "2024-02-15",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500"
      case "away":
        return "bg-yellow-500"
      case "offline":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Admin":
        return "text-red-400 bg-red-400/10 border-red-400/20"
      case "Moderator":
        return "text-accent bg-muted border-border"
      case "Member":
        return "text-gray-400 bg-gray-400/10 border-gray-400/20"
      default:
        return "text-gray-400 bg-gray-400/10 border-gray-400/20"
    }
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <div className="border-b border-gray-800 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">Workspace Members</h1>
            <p className="text-gray-400">Manage members and their roles</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-primary text-primary-foreground font-medium rounded hover:opacity-90 transition-colors">
              Invite Members
            </button>
            <button className="px-4 py-2 bg-black border border-accent text-accent font-medium rounded hover:bg-accent hover:text-primary-foreground transition-colors">
              Export List
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="p-6 border-b border-gray-800">
        <div className="grid grid-cols-4 gap-6">
          <div className="bg-gray-900 p-4 rounded border border-gray-800">
            <div className="text-2xl font-bold text-white">{mockMembers.length}</div>
            <div className="text-gray-400 text-sm">Total Members</div>
          </div>
          <div className="bg-gray-900 p-4 rounded border border-gray-800">
            <div className="text-2xl font-bold text-green-400">
              {mockMembers.filter((m) => m.status === "online").length}
            </div>
            <div className="text-gray-400 text-sm">Online Now</div>
          </div>
          <div className="bg-gray-900 p-4 rounded border border-gray-800">
            <div className="text-2xl font-bold text-red-400">
              {mockMembers.filter((m) => m.role === "Admin").length}
            </div>
            <div className="text-gray-400 text-sm">Admins</div>
          </div>
          <div className="bg-gray-900 p-4 rounded border border-gray-800">
            <div className="text-2xl font-bold text-accent">
              {mockMembers.filter((m) => m.role === "Moderator").length}
            </div>
            <div className="text-gray-400 text-sm">Moderators</div>
          </div>
        </div>
      </div>

      {/* Members List */}
      <div className="p-6">
        <div className="space-y-4">
          {mockMembers.map((member) => (
            <div
              key={member.id}
              className="bg-gray-900 border border-gray-800 rounded p-4 hover:border-gray-700 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={member.avatar || "/placeholder.svg"}
                      alt={member.name}
                      className="w-12 h-12 rounded-full border-2 border-gray-700"
                    />
                    <div
                      className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 ${getStatusColor(member.status)}`}
                    ></div>
                  </div>
                  <div>
                    <div className="font-medium text-white">{member.name}</div>
                    <div className="text-gray-400 text-sm">{member.username}</div>
                    <div className="text-gray-500 text-xs">Joined {member.joinedAt}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getRoleColor(member.role)}`}>
                    {member.role}
                  </span>
                  <div className="flex gap-2">
                    <button className="p-2 text-gray-400 hover:text-accent transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                      </svg>
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-400 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
