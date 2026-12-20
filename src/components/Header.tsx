import { nav } from "@/lib/content";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <a
          href="#top"
          aria-label="Flying Promotion — back to top"
          className="cursor-pointer flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <span className="w-3 h-3 bg-light-primary inline-block shrink-0" aria-hidden="true"></span>
          <span className="font-headline text-headline-sm text-light-on-surface tracking-tight whitespace-nowrap">
            Flying Promotion
          </span>
        </a>
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="cursor-pointer font-body text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-gutter-md shrink-0">
          <a
            href="#start-project"
            className="cursor-pointer inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-md md:px-gutter-lg py-gutter-sm rounded-none font-body text-label-md md:text-label-lg whitespace-nowrap gold-glow-subtle transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Book a 30-min call
          </a>
        </div>
      </div>
    </header>
  );
}
