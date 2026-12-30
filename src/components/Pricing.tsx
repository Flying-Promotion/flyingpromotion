"use client";

import { useBrief } from "@/components/BriefProvider";
import { waysToWork } from "@/lib/content";

const looks = [
  { bill: "bg-ink text-paper lg:col-span-7 lg:row-start-1 lg:mb-20", title: "text-green text-[clamp(3.25rem,9vw,8.25rem)]", button: "bg-green text-ink hover:bg-paper" },
  { bill: "bill-quiet bg-paper text-ink lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:-ml-8 lg:mt-40 lg:self-end lg:z-10", title: "text-[clamp(3rem,6.6vw,6.5rem)] [font-stretch:72%]", button: "bg-ink text-green hover:bg-green hover:text-ink" },
];

export default function Pricing() {
  const { addScope } = useBrief();

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="overflow-clip pb-10 pt-8 text-ink lg:pb-14 lg:pt-12">
      <div className="bill bill-sheets -mx-3 rotate-[0.35deg] bg-amber px-7 pb-24 pt-20 [--crease-size:cover] [--crease-turn:scaleX(-1)] md:px-10 lg:pb-32 lg:pt-28">
      <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[2fr_1fr] lg:items-end">
        <h2 id="pricing-heading" className="display text-[clamp(2.75rem,7.4vw,6.75rem)]">
          Two ways to work with us.
        </h2>
        <p className="relative z-[3] max-w-[40ch] text-xl leading-snug">
          We agree the price with you before any work starts. Tell us what you need and we will quote for it.
        </p>
      </div>

      <div className="relative z-[3] grid gap-3 lg:grid-cols-12 lg:gap-0">
        {waysToWork.map((way, i) => (
          <article key={way.title} className={`bill flex flex-col items-start justify-between gap-10 p-6 sm:p-10 ${looks[i].bill}`}>
            <div>
              <h3 className={`display ${looks[i].title}`}>{way.title}</h3>
              <p className="mt-4 text-2xl font-semibold">{way.how}</p>
            </div>
            <div className="relative z-[3] max-w-[46ch] space-y-4 text-xl leading-snug">
              <p>{way.desc}</p>
              <p>{way.fits}</p>
            </div>
            <a href="#start-project" onClick={() => addScope(way.scope)} className={`btn relative z-[3] ${looks[i].button}`}>
              {way.action}
            </a>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
