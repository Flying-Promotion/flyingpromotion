"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import ScopeButton from "@/components/ScopeButton";
import { campaigns } from "@/lib/content";

const creases = ["", "[--crease-turn:scaleX(-1)]", "[--crease-at:90%_70%]"];

const shapes = [
  { ratio: "aspect-video", place: "col-span-2 lg:col-span-4 lg:col-start-1 lg:row-start-1", tilt: "-rotate-[0.6deg]", size: "(min-width: 1024px) 38vw, 100vw" },
  { ratio: "aspect-square", place: "self-end lg:col-span-2 lg:col-start-2 lg:row-start-2 lg:-mt-6 lg:z-10", tilt: "rotate-1", size: "(min-width: 1024px) 20vw, 50vw" },
  { ratio: "aspect-[9/16]", place: "lg:col-span-2 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:mt-16 lg:-ml-5 lg:z-10", tilt: "rotate-[0.5deg]", size: "(min-width: 1024px) 22vw, 50vw" },
];

export default function Work() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = campaigns[index];

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + campaigns.length) % campaigns.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="marketing-media" aria-labelledby="work-heading" className="overflow-clip px-4 pb-20 pt-24 text-paper md:px-7 lg:pb-28 lg:pt-32">
      <h2 id="work-heading" className="display max-w-[14ch] text-[clamp(2.75rem,7.4vw,6.75rem)] text-green">
        One shoot, cut for every placement.
      </h2>

      <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="flex flex-col gap-10">
          <div role="tablist" aria-label="Campaign formats" aria-orientation="vertical" onKeyDown={onKeyDown} className="flex flex-col items-start">
            {campaigns.map((item, i) => (
              <button
                key={item.key}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${item.key}`}
                aria-selected={i === index}
                aria-controls="campaign-panel"
                tabIndex={i === index ? 0 : -1}
                onClick={() => setIndex(i)}
                className={`display py-1.5 text-left text-[clamp(2.25rem,4.4vw,4rem)] transition-[font-stretch,color] duration-500 ease-paste ${
                  i === index ? "text-paper [font-stretch:115%]" : "text-[#8fa385] [font-stretch:70%] hover:text-green"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div id="campaign-panel" role="tabpanel" aria-labelledby={`tab-${active.key}`} className="flex flex-col items-start gap-7">
            <p className="max-w-[46ch] text-xl leading-snug">{active.line}</p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-on-ink">
              {active.beats.map(([term, detail]) => (
                <div key={term} className="contents">
                  <dt className="font-semibold text-green">{term}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
            <ScopeButton scope={active.scope} className="bg-green text-ink hover:bg-paper" />
          </div>
        </div>

        <div>
          <div key={active.key} className="grid grid-cols-2 gap-3 lg:grid-cols-6 lg:gap-0">
            {shapes.map((shape, i) => (
              <figure key={shape.ratio} className={`relative ${shape.place}`}>
                <div className={`paste bill overflow-hidden border-[6px] border-paper lg:border-[10px] ${shape.ratio} ${shape.tilt} ${creases[i]}`} style={{ animationDelay: `${i * 90}ms` }}>
                  <Image
                    src={active.image}
                    alt={i === 0 ? `Illustrative picture for ${active.name.toLowerCase()}` : ""}
                    fill
                    sizes={shape.size}
                    style={{ objectPosition: active.crops[i] }}
                    className="-z-10 object-cover"
                  />
                  <figcaption className="absolute bottom-0 left-0 z-[3] bg-green px-3 py-1.5 text-base font-semibold text-ink">
                    {active.placements[i]}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-base text-on-ink">Pictures on this page are illustrative. They are not client work.</p>
        </div>
      </div>
    </section>
  );
}
