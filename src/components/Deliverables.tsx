"use client";

import { useState } from "react";
import { deliverables } from "@/lib/content";
import { useBrief } from "@/components/BriefProvider";

export default function Deliverables() {
  const [activeKey, setActiveKey] = useState(deliverables[0].key);
  const active = deliverables.find((d) => d.key === activeKey) ?? deliverables[0];
  const { setScopeActive } = useBrief();

  const includeInBrief = () => {
    setScopeActive(active.scopeLabel);
    document.getElementById("start-project")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="deliverables"
      aria-labelledby="deliverables-heading"
      className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-12 md:py-section border-b border-light-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-secondary">[ What we do ]</span>
          <h2
            id="deliverables-heading"
            className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
          >
            Think it. Shape it. Ship it. Grow it.
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
          Two founders, senior specialists, and fast AI tooling—turning ideas into products people pay for.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 border border-light-outline-variant bg-light-surface-container-lowest">
        <div
          className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col divide-y divide-light-outline-variant"
          role="tablist"
          aria-label="Flying Promotion services"
          aria-orientation="vertical"
        >
          {deliverables.map((item) => {
            const isSelected = item.key === activeKey;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveKey(item.key)}
                className={`group cursor-pointer text-left p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isSelected
                    ? "bg-light-primary text-light-on-primary"
                    : "bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low"
                }`}
              >
                <span className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-sm">{item.tabTitle}</span>
                  <span
                    className={`font-label text-label-sm ${
                      isSelected ? "opacity-90" : "text-light-on-surface-variant"
                    }`}
                  >
                    {item.tabSub}
                  </span>
                </span>
                <span
                  className={`material-symbols-outlined text-body-lg shrink-0 transition-transform duration-state-change ease-state-change group-hover:translate-x-1 ${
                    isSelected ? "" : "text-light-on-surface-variant"
                  }`}
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-light-surface-container-low">
          <div
            key={active.key}
            className="animate-panel-enter p-gutter-lg md:p-gutter-xl h-full flex flex-col justify-between gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
                <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  {active.title}
                </h3>
                <span className="font-label text-label-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-xs text-light-on-surface">
                  {active.cadence}
                </span>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                {active.summary}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <div className="bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-secondary uppercase">Core deliverables</span>
                  <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface">
                    {active.outputs.map((output) => (
                      <li key={output} className="flex items-center gap-gutter-sm">
                        <span className="material-symbols-outlined text-light-primary text-body-md" aria-hidden="true">
                          check
                        </span>
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="group border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xs overflow-hidden">
                  <img
                    src={active.image}
                    alt={`${active.title} — ${active.tabSub}`}
                    width={1200}
                    height={896}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover rounded-none transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm text-light-on-surface-variant">{active.channel}</span>
              <button
                type="button"
                onClick={includeInBrief}
                className="cursor-pointer inline-flex items-center gap-gutter-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-lg py-gutter-sm rounded-none font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  add
                </span>
                <span>Include in project brief</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
