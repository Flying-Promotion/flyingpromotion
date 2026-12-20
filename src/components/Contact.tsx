"use client";

import { useState, type FormEvent } from "react";
import { scopeOptions, site } from "@/lib/content";
import { useBrief } from "@/components/BriefProvider";

type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const { selected, toggleScope } = useBrief();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedScope, setSubmittedScope] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      message: String(data.get("message") || "").trim(),
      scope: selected.length ? selected.join(", ") : "General product & design inquiry",
      company_website: String(data.get("company_website") || ""),
    };

    if (!payload.name || !payload.email) {
      setStatus("error");
      setErrorMsg("Please add your name and work email.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        throw new Error(json?.error || "Something went wrong. Please email us directly.");
      }
      setSubmittedScope(payload.scope);
      setStatus("success");
      formEl.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error && err.message ? err.message : "Something went wrong. Please email us directly."
      );
    }
  };

  return (
    <section
      id="start-project"
      aria-labelledby="contact-heading"
      className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-12 md:py-section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <span className="font-label text-label-md text-light-secondary">[ Contact ]</span>
          <h2
            id="contact-heading"
            className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
          >
            Tell us what you want to make.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            Prefer email? Write to{" "}
            <a href={`mailto:${site.email}`} className="text-light-primary hover:underline">
              {site.email}
            </a>{" "}
            — we reply within 24 hours.
          </p>
          <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
            <div className="flex items-start gap-gutter-md">
              <span className="font-label text-label-md text-light-primary tabular-nums">01</span>
              <span className="font-body text-body-md text-light-on-surface">
                Both founders read your brief—no account managers.
              </span>
            </div>
            <div className="flex items-start gap-gutter-md">
              <span className="font-label text-label-md text-light-primary tabular-nums">02</span>
              <span className="font-body text-body-md text-light-on-surface">
                You hear back within 24 hours with questions or a first view.
              </span>
            </div>
            <div className="flex items-start gap-gutter-md">
              <span className="font-label text-label-md text-light-primary tabular-nums">03</span>
              <span className="font-body text-body-md text-light-on-surface">
                If it fits, we book a 30-min call and send a plan within 48h.
              </span>
            </div>
          </div>
          <div className="bg-light-inverse-surface text-light-inverse-on-surface p-gutter-md font-label text-label-sm flex flex-col gap-gutter-xs">
            <span className="text-light-on-primary-container">❯ Flying Promotion status</span>
            <span className="opacity-90">read_by → both founders · reply → 24h</span>
            <span className="opacity-80">price → fixed · upfront · mood → still human</span>
          </div>
        </div>

        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl">
          <form id="brief-form" onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg" noValidate={false}>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface uppercase">What do you need?</span>
              <div className="flex flex-wrap gap-gutter-sm" id="scope-chips">
                {scopeOptions.map((scope) => {
                  const active = selected.includes(scope);
                  return (
                    <button
                      key={scope}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleScope(scope)}
                      className={`cursor-pointer border px-gutter-md py-gutter-xs font-body text-label-lg transition-colors duration-state-change ease-state-change ${
                        active
                          ? "border-light-primary bg-light-primary text-light-on-primary"
                          : "border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low"
                      }`}
                    >
                      {scope}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface uppercase">Your name</span>
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  maxLength={120}
                  placeholder="Alex Morgan"
                  className="w-full bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm rounded-none font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface uppercase">Work email</span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-gutter-md text-light-on-surface-variant text-body-lg pointer-events-none"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    maxLength={200}
                    placeholder="alex@company.com"
                    className="w-full bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-gutter-md py-gutter-sm rounded-none font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface uppercase">How can we help?</span>
              <textarea
                name="message"
                rows={3}
                maxLength={4000}
                placeholder="Tell us about your stage, goals, or timeline — rough is perfect..."
                className="w-full bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm rounded-none font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-0"
              ></textarea>
            </label>

            <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
              <label>
                Company website
                <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm text-light-on-surface-variant">We reply within 24 hours</span>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="cursor-pointer inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded-none font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-60 disabled:cursor-wait"
              >
                {status === "submitting" ? "Sending..." : "Send brief"}
              </button>
            </div>

            {status === "error" && (
              <div
                role="alert"
                className="bg-light-surface-container-low border border-light-error p-gutter-md flex items-start gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-light-error text-body-lg" aria-hidden="true">
                  error
                </span>
                <span className="font-body text-body-md text-light-on-surface">{errorMsg}</span>
              </div>
            )}

            {status === "success" && (
              <div
                id="brief-confirmation"
                role="status"
                className="bg-light-surface-container-low border border-light-primary p-gutter-md flex items-start gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-light-primary text-body-lg" aria-hidden="true">
                  check_circle
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-sm text-light-on-surface">
                    Thank you. Brief received.
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    Selected scope: {submittedScope}. Both founders will review your brief and reply within 24 hours.
                  </span>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
