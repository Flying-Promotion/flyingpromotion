"use client";

import { useEffect, useRef, useState } from "react";
import { cliViews, proofPoints, typewriterPhrases } from "@/lib/content";

type CliTab = "laws" | "ship" | "status";

const cliTabKeys: CliTab[] = ["laws", "ship", "status"];

export default function Hero() {
  const [cliTab, setCliTab] = useState<CliTab>("laws");
  const [typed, setTyped] = useState(typewriterPhrases[0]);
  const sectionRef = useRef<HTMLElement>(null);
  const xrayRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let phraseIdx = 0;
    let charIdx = typewriterPhrases[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = typewriterPhrases[phraseIdx];
      if (deleting) {
        charIdx -= 1;
        setTyped(current.slice(0, Math.max(0, charIdx)));
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % typewriterPhrases.length;
          timer = setTimeout(tick, 260);
          return;
        }
        timer = setTimeout(tick, 36);
      } else {
        charIdx += 1;
        setTyped(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          deleting = true;
          timer = setTimeout(tick, 1900);
          return;
        }
        timer = setTimeout(tick, 58);
      }
    };

    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    if (!section) return;

    const xray = xrayRef.current;
    const glow = glowRef.current;
    const coords = coordsRef.current;
    const layers = Array.from(section.querySelectorAll<SVGGElement>("[data-parallax]"));

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      if (xray) xray.style.clipPath = `circle(195px at ${px.toFixed(0)}px ${py.toFixed(0)}px)`;
      if (coords) {
        coords.textContent = `[X:${px.toFixed(0).padStart(3, "0")} · Y:${py.toFixed(0).padStart(3, "0")}]`;
      }
      if (glow) {
        glow.style.opacity = "1";
        glow.style.background = `radial-gradient(460px circle at ${px.toFixed(0)}px ${py.toFixed(0)}px, rgba(142, 224, 90, 0.16), rgba(240, 188, 85, 0.06) 45%, transparent 72%)`;
      }

      const nx = (px / rect.width - 0.5) * 2;
      const ny = (py / rect.height - 0.5) * 2;
      layers.forEach((layer) => {
        const depth = parseFloat(layer.getAttribute("data-parallax") || "12");
        layer.style.transform = `translate3d(${(nx * depth).toFixed(1)}px, ${(ny * depth).toFixed(1)}px, 0)`;
      });
    };

    const onLeave = () => {
      if (glow) glow.style.opacity = "0";
      if (xray) xray.style.clipPath = "circle(168px at 72% 46%)";
      if (coords) coords.textContent = "[HUMAN · IN THE LOOP]";
      layers.forEach((layer) => {
        layer.style.transform = "translate3d(0, 0, 0)";
      });
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = frameRef.current;
    if (!frame) return;

    const onMove = (e: PointerEvent) => {
      const rect = frame.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
      frame.style.transform = `perspective(900px) rotateX(${y.toFixed(2)}deg) rotateY(${x.toFixed(2)}deg)`;
    };
    const onLeave = () => {
      frame.style.transform = "";
    };

    frame.addEventListener("pointermove", onMove);
    frame.addEventListener("pointerleave", onLeave);
    return () => {
      frame.removeEventListener("pointermove", onMove);
      frame.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className="relative overflow-hidden border-b border-light-outline-variant bg-champagne-gradient"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img src="/images/image_1.png" alt="" className="w-full h-full object-cover opacity-20" />
      </div>
      <div
        ref={xrayRef}
        id="hero-xray-layer"
        className="pointer-events-none absolute inset-0 transition-[clip-path] duration-75 ease-out"
        aria-hidden="true"
        style={{ clipPath: "circle(168px at 72% 46%)" }}
      >
        <img src="/images/image_1.png" alt="" className="w-full h-full object-cover opacity-55" />
      </div>
      <div
        ref={glowRef}
        id="hero-cursor-glow"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(460px circle at 50% 50%, rgba(142, 224, 90, 0.16), rgba(240, 188, 85, 0.06) 45%, transparent 72%)",
        }}
      ></div>
      <div className="pointer-events-none absolute inset-0 max-w-7xl mx-auto" aria-hidden="true">
        <svg
          className="absolute -right-28 -top-24 w-[600px] h-[600px] text-light-primary opacity-25"
          viewBox="0 0 480 480"
          fill="none"
        >
          <g data-parallax="18" className="transition-transform duration-150 ease-out">
            <g className="animate-orbit-slow" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
              <circle cx="240" cy="240" r="206" stroke="currentColor" strokeWidth="1" strokeDasharray="6 8"></circle>
              <line x1="240" y1="16" x2="240" y2="464" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6"></line>
              <line x1="16" y1="240" x2="464" y2="240" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6"></line>
              <rect x="234" y="28" width="12" height="12" fill="currentColor"></rect>
            </g>
          </g>
          <g data-parallax="-28" className="transition-transform duration-150 ease-out">
            <g className="animate-orbit-reverse" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
              <circle cx="240" cy="240" r="144" stroke="#F0BC55" strokeWidth="1" strokeOpacity="0.75"></circle>
              <circle cx="384" cy="240" r="5" fill="#8EE05A"></circle>
            </g>
          </g>
          <g data-parallax="12" className="transition-transform duration-150 ease-out">
            <g className="animate-drift-float" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
              <rect x="96" y="96" width="288" height="288" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45"></rect>
            </g>
          </g>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-12 md:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg animate-hero-rise">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">Almost Human</span>
              <span className="font-label text-label-md text-light-on-surface-variant" aria-hidden="true">
                /
              </span>
              <span className="font-label text-label-md text-light-secondary">Business, Design &amp; Tech</span>
              <span
                ref={coordsRef}
                id="hero-coords"
                className="font-label text-label-sm text-light-primary bg-light-surface-container-lowest border border-light-outline-variant px-gutter-sm py-0.5 ml-gutter-xs"
              >
                [HUMAN · IN THE LOOP]
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Ship fast. <span className="text-light-primary">Stay human.</span>
            </h1>

            <div className="inline-flex items-center gap-gutter-sm self-start bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-xs">
              <span className="w-2 h-2 bg-light-secondary inline-block" aria-hidden="true"></span>
              <span className="font-label text-label-sm text-light-on-surface-variant uppercase">Focus:</span>
              <span id="kinetic-type" className="font-label text-label-md text-light-primary">
                {typed}
              </span>
              <span className="w-0.5 h-4 bg-light-secondary inline-block animate-blink-cursor" aria-hidden="true"></span>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Senior product studio for founders and growing teams. Strategy, design, and AI-native engineering in one
              team—fixed pricing, full code ownership.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#start-project"
                data-magnetic
                data-cursor-text="CALL"
                className="group cursor-pointer inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded-none font-body text-label-lg gold-glow-subtle transition-transform duration-150 ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span
                  className="material-symbols-outlined text-body-lg transition-transform duration-state-change ease-state-change group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
                <span>Book a free 30-min call</span>
              </a>
              <a
                href="#deliverables"
                data-magnetic
                data-cursor-text="EXPLORE"
                className="cursor-pointer inline-flex items-center justify-center bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-lg py-gutter-md rounded-none font-body text-label-lg transition-transform duration-150 ease-out hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Explore services
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg pt-gutter-lg mt-gutter-md border-t border-light-outline-variant">
              {proofPoints.map((item) => (
                <div key={item.value} className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-light-on-surface tabular-nums">{item.value}</span>
                  <span className="font-body text-body-md text-light-on-surface-variant">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-sm animate-hero-rise">
            <div
              ref={frameRef}
              id="hero-studio-frame"
              data-cursor-text="CLI"
              className="border border-light-outline-variant bg-light-inverse-surface text-light-inverse-on-surface overflow-hidden transition-transform duration-surface-enter ease-surface-enter"
            >
              <div className="flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm border-b border-light-outline">
                <div className="flex items-center gap-gutter-xs">
                  <span className="w-2.5 h-2.5 bg-light-secondary inline-block" aria-hidden="true"></span>
                  <span className="font-label text-label-sm uppercase">almost-human · cli</span>
                </div>
                <div className="flex items-center gap-gutter-xs" role="tablist" aria-label="Terminal view">
                  {cliTabKeys.map((key) => {
                    const active = cliTab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCliTab(key)}
                        className={
                          active
                            ? "cursor-pointer px-gutter-sm py-0.5 bg-light-primary text-light-on-primary font-label text-label-sm uppercase"
                            : "cursor-pointer px-gutter-sm py-0.5 border border-light-outline text-light-inverse-on-surface font-label text-label-sm uppercase hover:border-light-inverse-on-surface"
                        }
                      >
                        {key === "laws" ? "laws.ts" : key}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div
                id="cli-output"
                className="p-gutter-lg font-label text-label-sm leading-relaxed flex flex-col gap-gutter-xs min-h-[296px]"
              >
                {cliViews[cliTab].map((line, i) => (
                  <span key={`${cliTab}-${i}`} className={line.cls}>
                    {line.text}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Built by founders from: Apple · IKEA · T-Mobile · Allegro Pay
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">Code owned by you</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
