"use client";

import { useEffect } from "react";

export default function CustomCursor() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || reduced) return;

    const ring = document.getElementById("custom-cursor-ring");
    const dot = document.getElementById("custom-cursor-dot");
    const label = document.getElementById("custom-cursor-label");
    if (!ring || !dot || !label) return;
    const ringEl = ring;
    const dotEl = dot;
    const labelEl = label;

    document.body.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
      }
      dotEl.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
    };
    const onDown = () => ringEl.classList.add("is-click");
    const onUp = () => ringEl.classList.remove("is-click");

    const findTarget = (target: EventTarget | null) =>
      target instanceof Element ? target.closest("a, button, [data-cursor-text], article") : null;

    const onOver = (e: PointerEvent) => {
      const el = findTarget(e.target);
      if (!el) return;
      const labelText = el.getAttribute("data-cursor-text");
      if (labelText) {
        labelEl.textContent = labelText;
        ringEl.classList.add("is-label");
        ringEl.classList.remove("is-hover");
      } else {
        ringEl.classList.add("is-hover");
        ringEl.classList.remove("is-label");
      }
    };

    const onOut = (e: PointerEvent) => {
      const el = findTarget(e.target);
      if (!el) return;
      const related = e.relatedTarget;
      if (related instanceof Node && el.contains(related)) return;
      ringEl.classList.remove("is-hover", "is-label");
    };

    function render() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      const tx = `${(ringX - ringEl.offsetWidth / 2).toFixed(2)}px`;
      const ty = `${(ringY - ringEl.offsetHeight / 2).toFixed(2)}px`;
      ringEl.style.setProperty("--cx", tx);
      ringEl.style.setProperty("--cy", ty);
      ringEl.style.transform = `translate3d(${tx}, ${ty}, 0)`;
      raf = requestAnimationFrame(render);
    }
    raf = requestAnimationFrame(render);

    const magnets = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const cleanups: (() => void)[] = [];

    magnets.forEach((btn) => {
      const move = (e: PointerEvent) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      };
      const leave = () => {
        btn.style.transform = "";
      };
      btn.addEventListener("pointermove", move);
      btn.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        btn.removeEventListener("pointermove", move);
        btn.removeEventListener("pointerleave", leave);
      });
    });

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);

    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-custom-cursor");
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div id="custom-cursor-ring" aria-hidden="true">
        <span id="custom-cursor-label">VIEW</span>
      </div>
      <div id="custom-cursor-dot" aria-hidden="true"></div>
    </>
  );
}
