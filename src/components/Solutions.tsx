"use client";

import { useState } from "react";
import { stages } from "@/lib/content";

export default function Solutions() {
  const [stageIdx, setStageIdx] = useState(0);
  const stage = stages[stageIdx];

  return (
    <section
      id="channel-craft"
      aria-labelledby="solutions-heading"
      className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-12 md:py-section border-b border-light-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start mb-gutter-xl pb-gutter-xl border-b border-light-outline-variant">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-light-secondary">[ Two ways to build with us ]</span>
          <h2
            id="solutions-heading"
            className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
          >
            From first signal to product people rely on.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            Founders bring an idea, scaleups find their next shape, enterprises launch new ventures—fixed scope, full
            ownership from day one.
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <article
            data-cursor-text="OWN"
            className="cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change hover:border-light-primary"
          >
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary uppercase">
                01 · Internal &amp; Custom Platforms
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface">Own your software</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Custom dashboards, AI agents, and workflows built for how your company works—no subscriptions.
              </p>
            </div>
            <a
              href="#start-project"
              className="font-label text-label-sm text-light-primary uppercase inline-flex items-center gap-gutter-xs hover:underline"
            >
              <span>Scope an internal build</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </article>
          <article
            data-cursor-text="LAUNCH"
            className="cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change hover:border-light-primary"
          >
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-secondary uppercase">02 · Products &amp; Growth</span>
              <h3 className="font-headline text-headline-md text-light-on-surface">Build &amp; sell</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                From validated prototype and brand identity to launch and growth.
              </p>
            </div>
            <a
              href="#start-project"
              className="font-label text-label-sm text-light-primary uppercase inline-flex items-center gap-gutter-xs hover:underline"
            >
              <span>Start with a sprint</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </article>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-label text-label-md text-light-secondary">[ Solutions · 8-Stage Lifecycle ]</span>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Select a stage to inspect live workflow
          </span>
        </div>

        <div className="flex flex-wrap gap-gutter-xs" role="tablist" aria-label="Product lifecycle stages">
          {stages.map((item, idx) => {
            const active = idx === stageIdx;
            return (
              <button
                key={item.chip}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageIdx(idx)}
                className={`cursor-pointer px-gutter-md py-gutter-xs border font-label text-label-sm uppercase transition-colors duration-state-change ${
                  active
                    ? "border-light-primary bg-light-primary text-light-on-primary"
                    : "border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary"
                }`}
              >
                {item.chip}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-light-outline-variant bg-light-surface-container-lowest">
          <div className="lg:col-span-6 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md border-b lg:border-b-0 lg:border-r border-light-outline-variant">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-secondary uppercase">{stage.badge}</span>
              <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                {stage.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{stage.desc}</p>
            </div>
            <div className="flex flex-wrap gap-gutter-xs pt-gutter-sm">
              {stage.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-label text-label-sm bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-gutter-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 bg-light-inverse-surface text-light-inverse-on-surface p-gutter-lg font-label text-label-sm flex flex-col justify-center gap-gutter-xs">
            <span className="text-light-on-primary-container">❯ Flying Promotion run --project your-idea</span>
            <span className="opacity-90">{stage.cli[0]}</span>
            <span className="text-light-secondary">{stage.cli[1]}</span>
            <span className="opacity-80">{stage.cli[2]}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
