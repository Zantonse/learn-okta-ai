"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getPrevPage, getNextPage } from "@/lib/navigation";
import { useProgress } from "@/context/ProgressContext";
import { useState, useEffect } from "react";

export function PageNavigation() {
  const pathname = usePathname();
  const { isPageComplete, togglePageComplete } = useProgress();
  const prevPage = getPrevPage(pathname);
  const nextPage = getNextPage(pathname);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setCompleted(isPageComplete(pathname));
  }, [isPageComplete, pathname]);

  const handleToggle = () => {
    togglePageComplete(pathname);
    setCompleted(!completed);
  };

  return (
    <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
      {/* Mark as complete button */}
      <div className="mb-8 flex justify-center">
        <button
          onClick={handleToggle}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
            completed
              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          }`}
        >
          {completed ? (
            <>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Completed
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Mark as Complete
            </>
          )}
        </button>
      </div>

      {/* Prev/Next navigation */}
      <div className="flex justify-between gap-4">
        {prevPage ? (
          <Link
            href={prevPage.href}
            className="flex-1 group flex flex-col items-start p-4 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
          >
            <span className="text-sm text-gray-500 dark:text-gray-400 mb-1">Previous</span>
            <span className="text-blue-600 dark:text-blue-400 font-medium group-hover:underline">
              {prevPage.title}
            </span>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
        {nextPage ? (
          <Link
            href={nextPage.href}
            className="flex-1 group flex flex-col items-end p-4 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
          >
            <span className="text-sm text-gray-500 dark:text-gray-400 mb-1">Next</span>
            <span className="text-blue-600 dark:text-blue-400 font-medium group-hover:underline">
              {nextPage.title}
            </span>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </div>
  );
}
