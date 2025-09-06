"use client";

import type React from "react";

import TopBar from "@/components/top-bar";
import WorkspaceSidebar from "@/components/workspace-sidebar";
import { Suspense } from "react";

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen flex flex-col">
      <Suspense fallback={<div>Loading...</div>}>
        <TopBar showSearch />
      </Suspense>
      <div className="flex flex-1 overflow-hidden">
        <WorkspaceSidebar />
        <main className="flex-1 overflow-hidden">{children}</main>
      </div>
    </div>
  );
}
