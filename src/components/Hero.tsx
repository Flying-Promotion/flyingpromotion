"use client";

import Image from "next/image";
import { useBrief } from "@/components/BriefProvider";
import { CheckIcon, PlusIcon } from "@/components/icons";
import { heroBills, type HeroBill } from "@/lib/content";

function Bill({ bill, className, lettering, delay }: { bill: HeroBill; className: string; lettering: string; delay: number }) {
  const { selected, toggleScope } = useBrief();
  const added = selected.includes(bill.scope);

  return (
    <button
      type="button"
      aria-pressed={added}
      aria-label={`${bill.label}: add to brief`}
      onClick={() => toggleScope(bill.scope)}
      style={{ animationDelay: `${delay}ms` }}
      className={`paste bill group flex min-h-[230px] flex-col justify-between overflow-hidden p-4 text-left transition-transform duration-500 ease-paste hover:rotate-0 focus-visible:z-20 focus-visible:rotate-0 ${
        bill.image ? "bg-ink text-green" : "bg-amber text-ink"
      } ${className}`}
    >
      {bill.image && (
        <>
          <Image
            src={bill.image}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 28vw, 50vw"
            style={{ objectPosition: bill.position }}
            className="-z-10 object-cover"
          />
          <span className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink/85 to-transparent" />
        </>
      )}
      <span
        key={String(added)}
        className={`relative z-[3] inline-flex items-center gap-2 self-start px-3 py-2 text-base font-semibold ${
          added ? "stick -rotate-3 bg-green text-ink" : bill.image ? "bg-paper text-ink group-hover:bg-amber" : "bg-ink text-paper group-hover:bg-paper group-hover:text-ink"
        }`}
      >
        {added ? <CheckIcon /> : <PlusIcon />}
        {added ? "On your brief" : "Add to brief"}
      </span>
      <span className={`display ${lettering}`}>
        {bill.label}
      </span>
    </button>
  );
}

export default function Hero() {
  const [reels, websites] = heroBills.left;
  const [ads, film] = heroBills.right;

  return (
    <section
      aria-labelledby="hero-heading"
      className="grid grid-cols-2 overflow-clip px-2 pb-6 pt-3 lg:h-[calc(100svh-4rem)] lg:max-h-[1100px] lg:min-h-[600px] lg:grid-cols-[1fr_2.45fr_1fr] lg:grid-rows-[1.1fr_1fr] lg:px-0 lg:pb-0"
    >
      <div className="paste bill bill-sheets bill-lap z-10 col-span-2 flex flex-col justify-between gap-7 bg-green px-5 py-7 text-ink sm:px-9 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mx-7 lg:my-3 lg:-rotate-[0.9deg] lg:px-11 lg:pb-8 lg:pt-6 lg:shadow-[0_2px_4px_rgb(0_0_0/0.5),0_10px_44px_4px_rgb(0_0_0/0.75)]">
        <div className="hero-type">
          <h1 id="hero-heading" className="display">
            The campaign, and the site it lands on.
          </h1>
        </div>
        <div className="relative z-[3] flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <a href="#start-project" className="btn shrink-0 self-start bg-ink text-lg text-green hover:bg-paper hover:text-ink">
            Start a brief
          </a>
          <p className="max-w-[44ch] text-lg font-medium leading-snug text-on-green">
            One team for the film, the reels, the ads and the website, and for the software behind them.
          </p>
        </div>
      </div>

      <Bill bill={reels} delay={120} lettering="text-[clamp(2.6rem,13vw,6rem)] -ml-[0.32em] lg:text-[clamp(3.25rem,6.3vw,8rem)]"
        className="[--crease-at:80%_60%] -rotate-1 lg:col-start-1 lg:row-start-1 lg:-ml-4 lg:pl-8" />
      <Bill bill={ads} delay={200} lettering="text-[clamp(2.6rem,13vw,6rem)] lg:text-[clamp(3.25rem,6.6vw,8.5rem)]"
        className="[--crease-turn:scaleX(-1)] rotate-1 lg:col-start-3 lg:row-start-1 lg:-mr-4 lg:pl-12" />
      <Bill bill={websites} delay={280} lettering="text-[clamp(2.4rem,11vw,5.5rem)] [font-stretch:62%] lg:text-[clamp(3rem,5vw,6.25rem)]"
        className="[--crease-turn:rotate(180deg)] z-[1] -mt-2 rotate-1 lg:col-start-1 lg:row-start-2 lg:-mb-4 lg:-ml-4 lg:pb-10 lg:pl-9" />
      <Bill bill={film} delay={360} lettering="-mb-[0.24em] text-[clamp(3rem,15vw,7rem)] lg:-mb-[0.42em] lg:text-[clamp(3.5rem,7.6vw,9.5rem)]"
        className="[--crease-at:10%_90%] z-[1] -mt-2 -rotate-1 lg:col-start-3 lg:row-start-2 lg:-mb-4 lg:-mr-4 lg:pb-8 lg:pl-12" />
    </section>
  );
}
