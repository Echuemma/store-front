"use client";

import { useEffect } from "react";
import { useSearchStore } from "@/store/useSearchStore";

export function SearchShortcut() {
  const { openSearch, isOpen, closeSearch } = useSearchStore();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        isOpen ? closeSearch() : openSearch();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, openSearch, closeSearch]);

  return null;
}