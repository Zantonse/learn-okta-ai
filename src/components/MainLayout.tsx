"use client";

import { useState } from "react";
import { Header } from "./Header";
import { Navigation } from "./Navigation";
import { Notepad } from "./Notepad";

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <Navigation isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Notepad />
      <main className="lg:pl-72">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
