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
    <section id="start-project" aria-labelledby="contact-heading" className="overflow-clip pb-10 pt-2 text-ink lg:pb-14 lg:pt-4">
      <div className="bill bill-sheets -mx-3 -rotate-[0.35deg] bg-green px-7 pb-24 pt-20 [--crease-size:cover] md:px-10 lg:pb-32 lg:pt-28">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-14">
        <div className="flex flex-col gap-8">
          <h2 id="contact-heading" className="display text-[clamp(2.9rem,6.3vw,6.5rem)] !leading-[1.08]">
            Tell us what you are launching.
          </h2>
          <p className="relative z-[3] max-w-[44ch] text-xl leading-snug text-on-green">
            We reply within 24 hours, with questions or a first view. If it fits, we book a 30-minute call and send you a plan. You can also write to{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-ink underline">
              {site.email}
            </a>
            .
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bill bill-quiet z-[3] self-start bg-white p-6 sm:p-10">
          <div className="relative z-[3] flex flex-col gap-8">
            <fieldset>
              <legend className="mb-3 text-lg font-semibold">What do you need?</legend>
              <div className="flex flex-wrap gap-2">
                {scopeOptions.map((scope) => {
                  const active = selected.includes(scope);
                  return (
                    <button
                      key={scope}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleScope(scope)}
                      className={`min-h-11 border-2 border-ink px-3.5 py-2 font-semibold transition-colors ${
                        active ? "bg-ink text-green" : "bg-white text-ink hover:bg-green"
                      }`}
                    >
                      {scope}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {selected.length > 0 && (
              <ul aria-label="On your brief" className="-ml-9 flex flex-wrap items-start sm:-ml-16">
                {selected.map((scope, i) => (
                  <li
                    key={scope}
                    className={`bill stick -mr-1 -mt-1 px-4 py-3 ${["bg-ink text-green", "bg-amber text-ink", "bg-green text-ink"][i % 3]} ${
                      ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"][i % 4]
                    }`}
                  >
                    <span className="display text-[clamp(1.5rem,2.6vw,2.4rem)] [font-stretch:80%]">{scope}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="text-lg font-semibold">Your name</span>
                <input type="text" name="name" required minLength={2} maxLength={120} autoComplete="name" className="field" />
              </label>
              <label className="block">
                <span className="text-lg font-semibold">Work email</span>
                <input
                  type="email"
                  name="email"
                  required
                  maxLength={200}
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@company.com"
                  className="field"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-lg font-semibold">What are you launching, and when?</span>
              <textarea name="message" rows={4} maxLength={4000} placeholder="Rough notes are fine" className="field resize-y"></textarea>
            </label>

            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Company website
                <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn self-start bg-ink text-lg text-green hover:bg-green hover:text-ink disabled:cursor-wait disabled:bg-ink-soft disabled:text-on-ink"
            >
              {status === "submitting" ? "Sending your brief" : "Send brief"}
            </button>

            {status === "error" && (
              <p role="alert" className="border-2 border-error p-4 font-semibold text-error">
                {errorMsg}
              </p>
            )}

            {status === "success" && (
              <div role="status" className="bg-green p-5">
                <p className="display text-3xl">Brief received.</p>
                <p className="mt-2 text-on-green">You asked about: {submittedScope}. We will reply within 24 hours.</p>
              </div>
            )}
          </div>
        </form>
      </div>
      </div>
    </section>
  );
}
