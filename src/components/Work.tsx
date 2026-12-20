"use client";

import { useEffect, useState } from "react";
import { reels, workCards } from "@/lib/content";

function formatTime(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const mins = String(Math.floor(s / 60)).padStart(2, "0");
  const rem = String(s % 60).padStart(2, "0");
  return `${mins}:${rem}`;
}

export default function Work() {
  const [activeReel, setActiveReel] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(34);

  useEffect(() => {
    if (!isPlaying) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 1.2));
    }, 250);
    return () => clearInterval(id);
  }, [isPlaying]);

  const active = reels[activeReel];
  const currentSec = (progress / 100) * active.durationSec;
  const sceneIdx = Math.min(active.scenes.length - 1, Math.floor((progress / 100) * active.scenes.length));
  const scene = active.scenes[sceneIdx] ?? active.scenes[0];

  const selectReel = (index: number) => {
    if (!reels[index]) return;
    setActiveReel(index);
    setIsPlaying(true);
    setProgress(4);
  };

  const togglePlayback = () => setIsPlaying((p) => !p);

  const handleSeek = (clientX: number, rect: DOMRect) => {
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    setProgress(ratio * 100);
  };

  return (
    <section
      id="marketing-media"
      aria-labelledby="work-heading"
      className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-12 md:py-section border-b border-light-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-secondary">Digital Marketing in Motion</span>
          <h2
            id="work-heading"
            className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
          >
            Creative built to convert.
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
          From 9:16 social reels to brand launch films—every frame stops the scroll and drives measurable conversions.
        </p>
      </div>

      <div className="border border-light-outline-variant bg-light-surface-container-lowest mb-gutter-xl">
        <div className="relative aspect-[16/9] overflow-hidden bg-light-inverse-surface">
          <img
            key={active.code}
            id="reel-stage-image"
            src={active.image}
            alt={`${active.title} — ${active.sub}`}
            width={1376}
            height={768}
            className={`w-full h-full object-cover rounded-none animate-ken-burns ${isPlaying ? "" : "is-paused"}`}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/40"
            aria-hidden="true"
          ></div>
          <div className="absolute top-gutter-md left-gutter-md right-gutter-md flex items-center justify-between gap-gutter-md pointer-events-none">
            <div className="inline-flex items-center gap-gutter-sm bg-light-inverse-surface/90 text-light-inverse-on-surface border border-light-outline px-gutter-md py-gutter-xs">
              <span
                className="w-2 h-2 bg-light-secondary inline-block"
                aria-hidden="true"
                style={isPlaying ? undefined : { opacity: 0.35 }}
              ></span>
              <span id="reel-status-label" className="font-label text-label-sm uppercase">
                {active.code} · {isPlaying ? "PLAYING" : "PAUSED"}
              </span>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <span
                id="reel-timecode"
                className="font-label text-label-sm bg-light-inverse-surface/90 text-light-secondary border border-light-outline px-gutter-md py-gutter-xs tabular-nums"
              >
                {formatTime(currentSec)} / {formatTime(active.durationSec)}
              </span>
              <span className="hidden sm:inline-block font-label text-label-sm bg-light-surface-container-lowest/90 text-light-on-surface border border-light-outline-variant px-gutter-md py-gutter-xs">
                {active.format}
              </span>
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-gutter-lg left-gutter-lg right-gutter-lg flex items-end justify-between gap-gutter-md">
            <div className="bg-light-inverse-surface/85 border border-light-outline-variant px-gutter-md py-gutter-sm max-w-lg">
              <span className="font-label text-label-sm text-light-secondary uppercase block">{scene.tag}</span>
              <span className="font-body text-body-md text-light-on-surface">{scene.caption}</span>
            </div>
          </div>
          <button
            type="button"
            id="reel-center-play"
            data-cursor-text="PLAY / PAUSE"
            aria-label={isPlaying ? "Pause campaign reel" : "Play campaign reel"}
            onClick={togglePlayback}
            className="cursor-pointer absolute inset-0 flex items-center justify-center group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="w-16 h-16 bg-light-primary text-light-on-primary border border-light-surface-container-lowest flex items-center justify-center transition-transform duration-150 ease-out group-hover:scale-110">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                {isPlaying ? "pause" : "play_arrow"}
              </span>
            </span>
          </button>
        </div>

        <div className="bg-light-inverse-surface text-light-inverse-on-surface p-gutter-md md:px-gutter-lg flex flex-col gap-gutter-md border-t border-light-outline-variant">
          <div
            id="reel-progress-track"
            role="slider"
            aria-label="Reel timeline scrubber"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            tabIndex={0}
            data-cursor-text="SEEK"
            onClick={(e) => handleSeek(e.clientX, e.currentTarget.getBoundingClientRect())}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setProgress((p) => Math.min(100, p + 5));
              if (e.key === "ArrowLeft") setProgress((p) => Math.max(0, p - 5));
            }}
            className="cursor-pointer w-full py-1.5 group"
          >
            <div className="w-full h-1.5 bg-light-outline-variant overflow-hidden group-hover:h-2 transition-all duration-150">
              <div
                id="reel-progress-bar"
                className="h-full bg-light-secondary transition-all duration-150"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                id="reel-play-btn"
                data-cursor-text="TOGGLE"
                onClick={togglePlayback}
                className="cursor-pointer inline-flex items-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-md py-gutter-xs font-label text-label-sm uppercase hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  {isPlaying ? "pause" : "play_arrow"}
                </span>
                <span>{isPlaying ? "Pause" : "Play"}</span>
              </button>
              <button
                type="button"
                id="reel-restart-btn"
                data-cursor-text="RESTART"
                aria-label="Restart reel"
                onClick={() => {
                  setProgress(0);
                  setIsPlaying(true);
                }}
                className="cursor-pointer inline-flex items-center justify-center border border-light-outline text-light-inverse-on-surface px-gutter-sm py-gutter-xs font-label text-label-sm uppercase hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  replay
                </span>
              </button>
              <div className="flex flex-col pl-gutter-xs">
                <span className="font-headline text-headline-sm text-light-inverse-on-surface">{active.title}</span>
                <span className="font-label text-label-sm text-light-inverse-on-surface opacity-75">{active.sub}</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-xs" role="tablist" aria-label="Select marketing reel">
              {reels.map((reel, idx) => {
                const isActive = idx === activeReel;
                return (
                  <button
                    key={reel.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectReel(idx)}
                    className={`cursor-pointer px-gutter-md py-gutter-xs border font-label text-label-sm uppercase transition-colors duration-state-change ${
                      isActive
                        ? "border-light-primary bg-light-primary text-light-on-primary"
                        : "border-light-outline bg-transparent text-light-inverse-on-surface hover:border-light-inverse-on-surface"
                    }`}
                  >
                    {reel.switchLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        {workCards.map((card) => (
          <article
            key={card.title}
            data-cursor-text="WATCH"
            role="button"
            tabIndex={0}
            onClick={() => {
              selectReel(card.reel);
              document.getElementById("marketing-media")?.scrollIntoView({ behavior: "smooth" });
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                selectReel(card.reel);
                document.getElementById("marketing-media")?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="group cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant flex flex-col transition-colors duration-state-change hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <div className="relative overflow-hidden border-b border-light-outline-variant">
              <img
                src={card.image}
                alt={`${card.title} — ${card.label}`}
                width={1200}
                height={896}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover rounded-none transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.04]"
              />
              <span className="absolute bottom-gutter-sm right-gutter-sm bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-sm px-gutter-sm py-gutter-xs">
                {card.badge}
              </span>
            </div>
            <div className="p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-secondary uppercase">{card.label}</span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">{card.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">{card.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
