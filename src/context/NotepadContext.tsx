"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";

interface NotepadContextType {
  isOpen: boolean;
  toggleNotepad: () => void;
  openNotepad: () => void;
  closeNotepad: () => void;
  content: string;
  setContent: (content: string) => void;
  isSaving: boolean;
  lastSaved: Date | null;
  saveNotes: () => void;
  downloadNotes: () => void;
  hasUnsavedChanges: boolean;
  width: number;
  setWidth: (width: number) => void;
  minWidth: number;
  maxWidth: number;
}

const NotepadContext = createContext<NotepadContextType | undefined>(undefined);

const STORAGE_KEY = "oktailearn-notes";
const WIDTH_STORAGE_KEY = "oktailearn-notes-width";
const DEFAULT_WIDTH = 400;
const MIN_WIDTH = 320;
const MAX_WIDTH = 800;

export function NotepadProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [savedContent, setSavedContent] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);
  const [width, setWidthState] = useState(DEFAULT_WIDTH);

  // Load notes and width from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      const savedTimestamp = localStorage.getItem(`${STORAGE_KEY}-timestamp`);
      const savedWidth = localStorage.getItem(WIDTH_STORAGE_KEY);

      if (stored) {
        setContent(stored);
        setSavedContent(stored);
      }
      if (savedTimestamp) {
        setLastSaved(new Date(savedTimestamp));
      }
      if (savedWidth) {
        const parsedWidth = parseInt(savedWidth, 10);
        if (!isNaN(parsedWidth) && parsedWidth >= MIN_WIDTH && parsedWidth <= MAX_WIDTH) {
          setWidthState(parsedWidth);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  // Auto-save to localStorage on content change (debounced)
  useEffect(() => {
    if (!isLoaded) return;

    const timer = setTimeout(() => {
      if (typeof window !== "undefined" && content !== savedContent) {
        localStorage.setItem(STORAGE_KEY, content);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [content, savedContent, isLoaded]);

  const toggleNotepad = () => setIsOpen(!isOpen);
  const openNotepad = () => setIsOpen(true);
  const closeNotepad = () => setIsOpen(false);

  const hasUnsavedChanges = content !== savedContent;

  const setWidth = useCallback((newWidth: number) => {
    const clampedWidth = Math.min(Math.max(newWidth, MIN_WIDTH), MAX_WIDTH);
    setWidthState(clampedWidth);
    if (typeof window !== "undefined") {
      localStorage.setItem(WIDTH_STORAGE_KEY, clampedWidth.toString());
    }
  }, []);

  const saveNotes = useCallback(() => {
    setIsSaving(true);
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, content);
        const now = new Date();
        localStorage.setItem(`${STORAGE_KEY}-timestamp`, now.toISOString());
        setLastSaved(now);
        setSavedContent(content);
      }
    } finally {
      setIsSaving(false);
    }
  }, [content]);

  const downloadNotes = useCallback(() => {
    const header = `# AI Learning Notes

> Notes taken while learning about Okta AI, Auth0 for AI, and Okta Secures AI.
> Exported: ${new Date().toLocaleString()}

---

`;
    const fileContent = content ? header + content : header + "(No notes yet)";

    const blob = new Blob([fileContent], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AINotes.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [content]);

  return (
    <NotepadContext.Provider
      value={{
        isOpen,
        toggleNotepad,
        openNotepad,
        closeNotepad,
        content,
        setContent,
        isSaving,
        lastSaved,
        saveNotes,
        downloadNotes,
        hasUnsavedChanges,
        width,
        setWidth,
        minWidth: MIN_WIDTH,
        maxWidth: MAX_WIDTH,
      }}
    >
      {children}
    </NotepadContext.Provider>
  );
}

export function useNotepad() {
  const context = useContext(NotepadContext);
  if (context === undefined) {
    throw new Error("useNotepad must be used within a NotepadProvider");
  }
  return context;
}
