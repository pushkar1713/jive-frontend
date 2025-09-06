"use client";

import { Input } from "@/components/ui/input";
import ThemeToggle from "@/components/theme-toggle";
import { Search, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function TopBar({
  showSearch = true,
}: {
  showSearch?: boolean;
}) {
  const router = useRouter();
  return (
    <div className="h-[73px] w-full border-b border-border bg-card/70 backdrop-blur flex items-center">
      <div className="w-full px-3 md:px-4 flex items-center gap-2">
        {/* Left actions keep compact like the reference */}
        <button
          className="hidden md:inline-flex h-8 items-center justify-center rounded-md border border-border hover:bg-muted px-3 gap-2"
          aria-label="Dashboard"
          onClick={() => router.push("/dashboard")}
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm font-medium">Dashboard</span>
        </button>

        {/* Search centered and prominent */}
        {showSearch ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="w-full max-w-xl relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="pl-9 h-9 bg-background border border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
        ) : (
          <div className="flex-1" />
        )}

        {/* Right controls: theme only */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
