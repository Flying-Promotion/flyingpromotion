import { marqueeItems } from "@/lib/content";

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div
      className="marquee-wrap overflow-hidden border-b border-light-outline-variant bg-light-inverse-surface text-light-inverse-on-surface py-gutter-md"
      aria-label="Flying Promotion capabilities"
    >
      <div className="animate-marquee items-center gap-gutter-xl">
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="contents">
            <span
              className={`font-label text-label-md uppercase whitespace-nowrap ${
                i === items.length - 1 ? "pr-gutter-xl" : ""
              }`}
            >
              {item}
            </span>
            <span className="font-label text-label-md text-light-secondary" aria-hidden="true">
              /
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
