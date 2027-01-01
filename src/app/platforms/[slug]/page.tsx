import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  Bullets,
  ContactCta,
  DeliveryGrid,
  IndustryCard,
  MlQualitySection,
  PageHeader,
  Section,
  SectionHeading,
  TierLadder,
} from "@/components/OfferSections";
import { Reveal } from "@/components/Reveal";
import { PLATFORMS, getIndustry, getPlatform } from "@/lib/offer";

export const dynamicParams = false;

export function generateStaticParams() {
  return PLATFORMS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const p = getPlatform(params.slug);
  if (!p) return {};
  return {
    title: `${p.name} — Neiman Analytics`,
    description: p.intro,
  };
}

export default function PlatformPage({ params }: { params: { slug: string } }) {
  const platform = getPlatform(params.slug);
  if (!platform) notFound();

  const industries = platform.industries
    .map((s) => getIndustry(s))
    .filter((i) => i !== undefined);

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/platforms", label: "Platforms" },
          { href: `/platforms/${platform.slug}`, label: platform.name },
        ]}
        title={platform.name}
        lede={platform.intro}
        chips={[platform.tagline]}
      />

      {platform.lead && (
        <Section>
          <Reveal>
            <article className="card p-8 sm:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Flagship
              </p>
              <h2 className="text-silver mt-4 font-display text-3xl font-semibold tracking-tight">
                {platform.lead.title}
              </h2>
              <p className="mt-5 max-w-2xl leading-relaxed text-muted">
                {platform.lead.body}
              </p>
              <div className="mt-8">
                <Bullets items={platform.lead.points} />
              </div>
              <Link
                href={`/industries/${platform.lead.industry}`}
                className="btn btn-secondary mt-10"
              >
                Manufacturing &amp; distribution
              </Link>
            </article>
          </Reveal>
        </Section>
      )}

      <Section>
        <SectionHeading eyebrow="What you get" title={`What a ${platform.name} build includes.`} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {platform.pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 80}>
              <article className="card h-full p-8">
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{pillar.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {platform.mlQuality && <MlQualitySection />}

      <Section>
        <SectionHeading
          eyebrow="Industries"
          title={
            industries.length === 1
              ? "Built for one industry first."
              : `${industries.length} industry packages.`
          }
        >
          Each package brings the data model, the headline analytic, the
          dashboards and the compliance controls for its industry.
        </SectionHeading>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <IndustryCard key={ind.slug} industry={ind} delay={i * 60} />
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

      <ContactCta title={`Thinking about ${platform.name}?`} />
    </>
  );
}
