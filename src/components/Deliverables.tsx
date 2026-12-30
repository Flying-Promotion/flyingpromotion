import Image from "next/image";
import ScopeButton from "@/components/ScopeButton";
import { services, type Service } from "@/lib/content";

function ServiceBill({ service, className, type, button, wide = false }: { service: Service; className: string; type: string; button: string; wide?: boolean }) {
  return (
    <article className={`bill flex flex-col justify-between gap-10 p-6 sm:p-9 ${className}`}>
      <h3 className={`display ${type}`}>{service.title}</h3>
      <div className={wide ? "relative z-[3] grid gap-8 lg:grid-cols-[1fr_1fr_auto] lg:items-end" : "relative z-[3] flex flex-col items-start gap-7"}>
        <p className="max-w-[42ch] text-xl leading-snug">{service.summary}</p>
        <ul className="space-y-1.5 font-semibold">
          {service.outputs.map((output) => (
            <li key={output}>{output}</li>
          ))}
        </ul>
        <div>
          <ScopeButton scope={service.scope} className={button} />
        </div>
      </div>
    </article>
  );
}

export default function Deliverables() {
  const [design, software, leadership, business] = services;

  return (
    <section id="deliverables" aria-labelledby="deliverables-heading" className="overflow-clip bg-paper px-4 pb-24 pt-24 text-ink md:px-7 lg:pb-36 lg:pt-32">
      <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[2fr_1fr] lg:items-end">
        <h2 id="deliverables-heading" className="display text-[clamp(2.75rem,7.4vw,6.75rem)] [font-stretch:80%]">
          Think it. Shape it. Ship it. Grow it.
        </h2>
        <p className="max-w-[40ch] text-xl leading-snug">
          The work before the campaign, and the work that keeps going after it. Take one part or all of it.
        </p>
      </div>

      <div className="grid gap-3 lg:grid-cols-12 lg:gap-0">
        <ServiceBill
          service={design}
          className="bill-sheets bg-green lg:col-span-7 lg:min-h-[520px]"
          type="text-[clamp(3rem,8vw,7rem)]"
          button="bg-ink text-green hover:bg-paper hover:text-ink"
        />
        <div className="bill min-h-[300px] rotate-1 overflow-hidden lg:z-10 lg:col-span-5 lg:-ml-6 lg:mb-10 lg:mt-8">
          <Image
            src="/images/image_2.webp"
            alt="Illustrative brand guidelines, notebooks and business cards laid out on a dark desk"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="-z-10 object-cover"
          />
        </div>
        <ServiceBill
          service={software}
          className="bg-ink text-paper lg:col-span-5 lg:-mt-4 lg:min-h-[500px]"
          type="text-[clamp(3rem,6vw,5.5rem)] text-green [font-stretch:75%]"
          button="bg-green text-ink hover:bg-paper"
        />
        <ServiceBill
          service={leadership}
          className="[--crease-turn:scaleX(-1)] bg-amber lg:z-20 lg:col-span-7 lg:-ml-3 lg:-mt-16"
          type="text-[clamp(2.75rem,6.4vw,6rem)] [font-stretch:92%]"
          button="bg-ink text-amber hover:bg-paper hover:text-ink"
        />
        <ServiceBill
          service={business}
          wide
          className="[--crease-turn:rotate(180deg)] bill-quiet bg-white lg:z-20 lg:col-span-11 lg:col-start-2 lg:-mt-5"
          type="text-[clamp(2.75rem,8.2vw,7.5rem)] [font-stretch:86%]"
          button="bg-ink text-green hover:bg-green hover:text-ink"
        />
      </div>
    </section>
  );
}
