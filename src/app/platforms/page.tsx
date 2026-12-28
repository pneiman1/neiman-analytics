import type { Metadata } from "next";
import Link from "next/link";

import {
  ContactCta,
  DeliveryGrid,
  PageHeader,
  Section,
  SectionHeading,
  TierLadder,
} from "@/components/OfferSections";
import { Reveal } from "@/components/Reveal";
import { PLATFORMS } from "@/lib/offer";

export const metadata: Metadata = {
  title: "Platforms — Neiman Analytics",
  description:
    "Analytics platforms built on Databricks and Microsoft Fabric, delivered with automated pipelines, CI/CD and monitoring.",
};

export default function PlatformsIndex() {
  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/platforms", label: "Platforms" },
        ]}
        title="Two platforms, one way of delivering."
        lede="Databricks is our primary platform and carries every industry package. Microsoft Fabric is where we build for organisations already living in Dynamics 365 and Power BI. Both run in your own cloud account, and both are delivered the same way."
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {PLATFORMS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <Link
                href={`/platforms/${p.slug}`}
                className="group card flex h-full flex-col p-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <h2 className="font-display text-2xl font-semibold tracking-tight">
                  {p.name}
                </h2>
                <p className="mt-2 text-sm text-foreground/80">{p.tagline}</p>
                <p className="mt-5 flex-1 leading-relaxed text-muted">
                  {p.intro}
                </p>
                <span className="mt-7 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors group-hover:text-white">
                  {p.name}
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="How delivery works" title="Run like software, not a one-off project." />
        <div className="mt-12">
          <DeliveryGrid />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Engagements" title="From assessment to a managed platform." />
        <div className="mt-12">
          <TierLadder />
        </div>
      </Section>

      <ContactCta title="Which platform fits your data?" />
    </>
  );
}
