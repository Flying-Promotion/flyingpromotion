"use client";

import { useState, type CSSProperties } from "react";
import { stages } from "@/lib/content";

const creases = ["20% 10%", "75% 40%", "45% 85%", "95% 5%", "5% 60%", "60% 65%", "30% 35%", "85% 90%"];

export default function Solutions() {
  const [stop, setStop] = useState(2);
  const stage = stages[stop];

  return (
    <section id="channel-craft" aria-labelledby="solutions-heading" className="overflow-clip px-4 pb-24 pt-24 text-paper md:px-7 lg:pb-32 lg:pt-32">
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-end">
        <h2 id="solutions-heading" className="display text-[clamp(2.75rem,7.4vw,6.75rem)] text-green">
          Stop at the end of any stage.
        </h2>
        <p className="max-w-[40ch] text-xl leading-snug">
          Eight stages take an idea from first signal to growth. Each one ends with something you keep. Pick where you would stop.
        </p>
      </div>

      <ol className="mt-12 grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:mt-16 lg:grid-cols-8">
        {stages.map((item, i) => {
          const pasted = i <= stop;
          return (
            <li key={item.name} className={i % 2 ? "lg:mt-5" : ""}>
              <button
                type="button"
                aria-current={i === stop ? "step" : undefined}
                aria-label={`Stage ${i + 1}, ${item.name}`}
                onClick={() => setStop(i)}
                style={{ "--crease-at": creases[i] } as CSSProperties}
                className={`flex h-20 w-full items-center gap-4 p-4 text-left transition-colors duration-300 sm:h-36 sm:flex-col sm:items-start sm:justify-between lg:h-64 ${
                  i === stop
                    ? "bill bg-amber text-ink"
                    : pasted
                      ? "bill bg-green text-ink hover:bg-paper"
                      : "bg-ink-soft text-on-ink hover:text-green"
                }`}
              >
                <span className="display text-2xl tabular-nums lg:text-5xl">{i + 1}</span>
                <span className="display text-[1.7rem] [font-stretch:80%] lg:text-[clamp(1.75rem,3.1vw,2.9rem)] lg:[font-stretch:62%]">{item.name}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div aria-live="polite" className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div>
          <h3 className="display text-[clamp(2.1rem,4.6vw,4.25rem)]">{stage.title}</h3>
          <p className="mt-5 max-w-[52ch] text-xl leading-snug text-on-ink">{stage.desc}</p>
        </div>
        <p className="max-w-[34ch] text-2xl leading-snug lg:pt-1">
          <span className="font-semibold text-amber">Stop here and you have </span>
          {stage.keep}.
        </p>
      </div>
    </section>
  );
}
