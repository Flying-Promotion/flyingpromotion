"use client";

import { useRef } from "react";
import { useBrief } from "@/components/BriefProvider";
import { nav, site } from "@/lib/content";

export default function Header() {
  const { selected } = useBrief();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => menuRef.current?.removeAttribute("open");

  return (
    <header className="sticky top-0 z-30 bg-ink text-paper">
      <div className="flex h-16 items-center justify-between gap-2 px-4 max-[339px]:px-3 sm:gap-4 md:px-7">
        <a href="#top" aria-label={`${site.name}, back to top`} className="display whitespace-nowrap text-xl text-green max-[379px]:text-base max-[339px]:text-[0.8rem] md:text-2xl">
          {site.name}
        </a>

        <div className="flex h-full items-center gap-2 sm:gap-4 lg:gap-8">
          <nav aria-label="Main" className="hidden items-center gap-7 font-semibold lg:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="py-2 decoration-green hover:underline">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#start-project"
            className="flex h-11 items-center gap-2 bg-green px-3 font-semibold text-ink transition-colors hover:bg-paper sm:px-4"
          >
            <span className="sm:hidden">Brief</span>
            <span className="hidden sm:inline">Start a brief</span>
            {selected.length > 0 && (
              <span key={selected.length} className="stick bg-ink px-2 text-green tabular-nums">
                <span className="sr-only">, services picked: </span>
                {selected.length}
              </span>
            )}
          </a>

          <details
            ref={menuRef}
            className="lg:hidden"
            onKeyDown={(e) => {
              if (e.key !== "Escape") return;
              closeMenu();
              menuRef.current?.querySelector("summary")?.focus();
            }}
          >
            <summary className="flex h-11 cursor-pointer list-none items-center px-2 font-semibold [&::-webkit-details-marker]:hidden">
              Menu
            </summary>
            <nav aria-label="Menu" className="absolute inset-x-0 top-16 flex flex-col bg-ink px-4 pb-6 pt-2 shadow-2xl">
              {[...nav, { label: "Start a brief", href: "#start-project" }].map((item) => (
                <a key={item.href} href={item.href} onClick={closeMenu} className="display py-3 text-3xl text-green">
                  {item.label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
