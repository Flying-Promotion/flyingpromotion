import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer id="agency" className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-12 flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-6 flex flex-col gap-gutter-sm">
            <span className="font-display text-headline-lg text-light-inverse-on-surface">{site.name}</span>
            <p className="font-body text-body-md text-light-inverse-on-surface opacity-85 max-w-md">
              Ship fast. Stay human. Strategy, design, and AI-native engineering in one senior team.
            </p>
          </div>
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase opacity-75">Menu</span>
            <a href="#deliverables" className="cursor-pointer font-body text-body-md hover:underline">
              Services
            </a>
            <a href="#channel-craft" className="cursor-pointer font-body text-body-md hover:underline">
              Solutions
            </a>
            <a href="#pricing" className="cursor-pointer font-body text-body-md hover:underline">
              Pricing
            </a>
            <a href="#start-project" className="cursor-pointer font-body text-body-md hover:underline">
              Contact
            </a>
          </div>
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase opacity-75">Connect</span>
            <a href="#start-project" className="cursor-pointer font-body text-body-md hover:underline">
              Send a brief
            </a>
            <a href="#marketing-media" className="cursor-pointer font-body text-body-md hover:underline">
              Work
            </a>
            <a href={`mailto:${site.email}`} className="cursor-pointer font-body text-body-md hover:underline">
              {site.email}
            </a>
          </div>
        </div>
        <div className="pt-gutter-lg border-t border-light-outline flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-label text-label-sm opacity-80">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span className="font-label text-label-sm opacity-80">Less guessing. More building.</span>
        </div>
      </div>
    </footer>
  );
}
