export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-12 md:py-section border-b border-light-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-secondary">[ Pricing ]</span>
          <h2
            id="pricing-heading"
            className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
          >
            Priced up front. No surprises.
          </h2>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
          Fixed price per stage or a monthly partnership. Stop at the end of any stage.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
        <article
          data-cursor-text="TEAM"
          className="cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg transition-colors duration-state-change hover:border-light-primary"
        >
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary uppercase">
                Monthly Partnership · Most Popular
              </span>
              <span className="font-label text-label-sm bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-0.5 text-light-on-surface">
                1-mo notice
              </span>
            </div>
            <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface">Lead Team</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              A senior product or tech lead—or a full design, engineering &amp; AI pod shipping a demo every Friday.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">Lead · 2 days/wk</span>
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">€6,000 / mo</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Lead + Design &amp; AI Pod
                </span>
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">€12,000 / mo</span>
              </div>
            </div>
          </div>
          <a
            href="#start-project"
            className="cursor-pointer inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-body text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
          >
            Start with a call
          </a>
        </article>

        <article
          data-cursor-text="SPRINT"
          className="cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg transition-colors duration-state-change hover:border-light-primary"
        >
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-light-secondary uppercase">Fixed-Price Project</span>
              <span className="font-label text-label-sm bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-0.5 text-light-on-surface">
                1–5 Sprints
              </span>
            </div>
            <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface">Sprint Build</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              One week to validate an idea, or 1–5 sprints to ship tested, documented software into your repo.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Validation Sprint
                </span>
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">€8,000 / sprint</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">Full MVP / Build</span>
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  from €8,000 / sprint
                </span>
              </div>
            </div>
          </div>
          <a
            href="#start-project"
            className="cursor-pointer inline-flex items-center justify-center bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-lg py-gutter-sm font-body text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            Scope a build
          </a>
        </article>
      </div>
    </section>
  );
}
