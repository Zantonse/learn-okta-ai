"use client";

import { ReactNode } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import { ProgressProvider } from "@/context/ProgressContext";
import { NotepadProvider } from "@/context/NotepadContext";
import { KeyboardShortcuts } from "./KeyboardShortcuts";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <NotepadProvider>
          {children}
          <KeyboardShortcuts />
        </NotepadProvider>
      </ProgressProvider>
    </ThemeProvider>
  );
}
