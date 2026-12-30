"use client";

import { useBrief } from "@/components/BriefProvider";
import { CheckIcon, PlusIcon } from "@/components/icons";
import type { Scope } from "@/lib/content";

/** Adds a service to the brief, or takes it off again. */
export default function ScopeButton({ scope, className = "" }: { scope: Scope; className?: string }) {
  const { selected, toggleScope } = useBrief();
  const added = selected.includes(scope);

  return (
    <button
      type="button"
      aria-pressed={added}
      aria-label={`${scope}: add to brief`}
      onClick={() => toggleScope(scope)}
      className={`btn relative z-[3] ${added ? "stick -rotate-3 border-2 border-ink bg-paper text-ink" : className}`}
    >
      {added ? <CheckIcon /> : <PlusIcon />}
      {added ? "On your brief" : "Add to brief"}
    </button>
  );
}
