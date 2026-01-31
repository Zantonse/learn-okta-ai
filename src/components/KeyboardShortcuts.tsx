"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getPrevPage, getNextPage } from "@/lib/navigation";

export function KeyboardShortcuts() {
  const [showHelp, setShowHelp] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleKeyPress = useCallback(
    (event: KeyboardEvent) => {
      // Ignore if user is typing in an input or textarea
      const target = event.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      switch (event.key.toLowerCase()) {
        case "j":
          // Next page
          const nextPage = getNextPage(pathname);
          if (nextPage) {
            router.push(nextPage.href);
          }
          break;
        case "k":
          // Previous page
          const prevPage = getPrevPage(pathname);
          if (prevPage) {
            router.push(prevPage.href);
          }
          break;
        case "?":
          // Toggle help modal
          setShowHelp((prev) => !prev);
          break;
        case "escape":
          // Close help modal
          setShowHelp(false);
          break;
        case "/":
          // Focus search
          event.preventDefault();
          const searchInput = document.querySelector(
            'input[placeholder*="Search"]'
          ) as HTMLInputElement;
          if (searchInput) {
            searchInput.focus();
          }
          break;
      }
    },
    [pathname, router]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [handleKeyPress]);

  if (!showHelp) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setShowHelp(false)}
      />

      {/* Modal */}
      <div className="relative bg-white dark:bg-gray-900 rounded-xl shadow-2xl w-full max-w-md p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Keyboard Shortcuts
          </h2>
          <button
            onClick={() => setShowHelp(false)}
            className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Navigation
          </h3>
          <div className="space-y-3">
            <ShortcutRow keys={["J"]} description="Go to next page" />
            <ShortcutRow keys={["K"]} description="Go to previous page" />
            <ShortcutRow keys={["/"]} description="Focus search" />
          </div>

          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide pt-4">
            General
          </h3>
          <div className="space-y-3">
            <ShortcutRow keys={["?"]} description="Show/hide this help" />
            <ShortcutRow keys={["Esc"]} description="Close dialogs" />
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            Press <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs">?</kbd> anytime to toggle this help
          </p>
        </div>
      </div>
    </div>
  );
}

function ShortcutRow({ keys, description }: { keys: string[]; description: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-700 dark:text-gray-300">{description}</span>
      <div className="flex items-center gap-1">
        {keys.map((key, i) => (
          <kbd
            key={i}
            className="min-w-[24px] h-6 px-2 flex items-center justify-center bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded text-xs font-mono text-gray-700 dark:text-gray-300"
          >
            {key}
          </kbd>
        ))}
      </div>
    </div>
  );
}
