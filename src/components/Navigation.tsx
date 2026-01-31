"use client";

import { ReactElement } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/navigation";
import { useProgress } from "@/context/ProgressContext";

interface NavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

// Color schemes for each section
const sectionColors: Record<string, {
  bg: string;
  border: string;
  text: string;
  icon: string;
  activeText: string;
  activeBg: string;
}> = {
  "Getting Started": {
    bg: "bg-gray-50 dark:bg-gray-900/50",
    border: "border-gray-300 dark:border-gray-700",
    text: "text-gray-600 dark:text-gray-400",
    icon: "text-gray-500",
    activeText: "text-gray-900 dark:text-gray-100",
    activeBg: "bg-gray-100 dark:bg-gray-800",
  },
  "Okta AI": {
    bg: "bg-blue-50/50 dark:bg-blue-950/30",
    border: "border-blue-300 dark:border-blue-800",
    text: "text-blue-700 dark:text-blue-400",
    icon: "text-blue-500 dark:text-blue-400",
    activeText: "text-blue-800 dark:text-blue-300",
    activeBg: "bg-blue-100 dark:bg-blue-900/50",
  },
  "Okta Secures AI": {
    bg: "bg-purple-50/50 dark:bg-purple-950/30",
    border: "border-purple-300 dark:border-purple-800",
    text: "text-purple-700 dark:text-purple-400",
    icon: "text-purple-500 dark:text-purple-400",
    activeText: "text-purple-800 dark:text-purple-300",
    activeBg: "bg-purple-100 dark:bg-purple-900/50",
  },
  "Auth0 for AI": {
    bg: "bg-orange-50/50 dark:bg-orange-950/30",
    border: "border-orange-300 dark:border-orange-800",
    text: "text-orange-700 dark:text-orange-400",
    icon: "text-orange-500 dark:text-orange-400",
    activeText: "text-orange-800 dark:text-orange-300",
    activeBg: "bg-orange-100 dark:bg-orange-900/50",
  },
};

// Icons for each section
const sectionIcons: Record<string, ReactElement> = {
  "Getting Started": (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  "Okta AI": (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  "Okta Secures AI": (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  "Auth0 for AI": (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
};

export function Navigation({ isOpen, onClose }: NavigationProps) {
  const pathname = usePathname();
  const { isPageComplete } = useProgress();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 z-40 w-72 h-[calc(100vh-4rem)] bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 overflow-y-auto transform transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="p-4 space-y-4">
          {navigation.map((section) => {
            const colors = sectionColors[section.title] || sectionColors["Getting Started"];
            const icon = sectionIcons[section.title];

            return (
              <div
                key={section.title}
                className={`rounded-xl overflow-hidden border ${colors.border} ${colors.bg}`}
              >
                {/* Section Header */}
                <div className={`px-3 py-2.5 border-b ${colors.border}`}>
                  <div className="flex items-center gap-2">
                    <span className={colors.icon}>{icon}</span>
                    <h3 className={`text-xs font-semibold uppercase tracking-wider ${colors.text}`}>
                      {section.title}
                    </h3>
                  </div>
                </div>

                {/* Section Items */}
                <ul className="p-2 space-y-1">
                  {section.items.map((item) => {
                    const isActive = pathname === item.href;
                    const isComplete = isPageComplete(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className={`flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${
                            isActive
                              ? `${colors.activeBg} ${colors.activeText} font-medium`
                              : "text-gray-700 hover:bg-white/50 dark:text-gray-300 dark:hover:bg-gray-800/50"
                          }`}
                        >
                          {isComplete ? (
                            <svg
                              className="w-4 h-4 text-green-500 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                          ) : (
                            <span className={`w-1.5 h-1.5 rounded-full ${isActive ? colors.icon : 'bg-gray-300 dark:bg-gray-600'}`} />
                          )}
                          <span>{item.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
