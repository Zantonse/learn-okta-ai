"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getAllPages } from "@/lib/navigation";

interface ProgressContextType {
  completedPages: Set<string>;
  togglePageComplete: (href: string) => void;
  isPageComplete: (href: string) => boolean;
  progress: number;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const STORAGE_KEY = "oktailearn-progress";

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completedPages, setCompletedPages] = useState<Set<string>>(new Set());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setCompletedPages(new Set(parsed));
      } catch {
        // Invalid stored data, start fresh
      }
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedPages]));
    }
  }, [completedPages, mounted]);

  const togglePageComplete = (href: string) => {
    setCompletedPages((prev) => {
      const next = new Set(prev);
      if (next.has(href)) {
        next.delete(href);
      } else {
        next.add(href);
      }
      return next;
    });
  };

  const isPageComplete = (href: string) => completedPages.has(href);

  const totalPages = getAllPages().length;
  const progress = totalPages > 0 ? (completedPages.size / totalPages) * 100 : 0;

  return (
    <ProgressContext.Provider
      value={{ completedPages, togglePageComplete, isPageComplete, progress }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  // Return a default value if used outside provider (for SSR)
  if (context === undefined) {
    return {
      completedPages: new Set<string>(),
      togglePageComplete: () => {},
      isPageComplete: () => false,
      progress: 0,
    };
  }
  return context;
}
