"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Scope } from "@/lib/content";

type BriefContextValue = {
  selected: Scope[];
  toggleScope: (scope: Scope) => void;
  addScope: (scope: Scope) => void;
};

const BriefContext = createContext<BriefContextValue | null>(null);

export function BriefProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Scope[]>([]);

  const toggleScope = (scope: Scope) => {
    setSelected((prev) => (prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]));
  };

  const addScope = (scope: Scope) => {
    setSelected((prev) => (prev.includes(scope) ? prev : [...prev, scope]));
  };

  return <BriefContext.Provider value={{ selected, toggleScope, addScope }}>{children}</BriefContext.Provider>;
}

export function useBrief() {
  const ctx = useContext(BriefContext);
  if (!ctx) throw new Error("useBrief must be used within BriefProvider");
  return ctx;
}
