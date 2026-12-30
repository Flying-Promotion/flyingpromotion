import { nav, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer id="agency" className="overflow-clip px-4 pb-8 pt-20 text-paper md:px-7 lg:pt-28">
      <p className="display text-[clamp(3.25rem,13.2vw,15rem)] text-green [font-stretch:84%]">{site.tagline}</p>
      <div className="mt-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-1 font-semibold">
          {[...nav, { label: "Start a brief", href: "#start-project" }].map((item) => (
            <a key={item.href} href={item.href} className="py-2 decoration-green hover:underline">
              {item.label}
            </a>
          ))}
        </nav>
        <a href={`mailto:${site.email}`} className="py-2 font-semibold text-green underline">
          {site.email}
        </a>
      </div>
      <p className="mt-8 text-base text-on-ink">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
