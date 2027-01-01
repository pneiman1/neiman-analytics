import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  Bullets,
  ComplianceCard,
  ContactCta,
  DeliveryGrid,
  DemoLinks,
  MlQualitySection,
  PageHeader,
  Section,
  SectionHeading,
  SpotlightCard,
  TierLadder,
} from "@/components/OfferSections";
import { Reveal } from "@/components/Reveal";
import { COMPLIANCE, INDUSTRIES, getIndustry } from "@/lib/offer";

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const ind = getIndustry(params.slug);
  if (!ind) return {};
  return {
    title: `${ind.name} — Neiman Analytics`,
    description: `${ind.hero.title} for ${ind.tagline.toLowerCase()}, on ${ind.platforms.join(" and ")}.`,
  };
}

const PLATFORM_SLUG: Record<string, string> = {
  Databricks: "databricks",
  "Microsoft Fabric": "fabric",
};

export default function IndustryPage({ params }: { params: { slug: string } }) {
  const ind = getIndustry(params.slug);
  if (!ind) notFound();
  const landing = ind.depth === "landing";

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/industries", label: "Industries" },
          { href: `/industries/${ind.slug}`, label: ind.name },
        ]}
        title={ind.name}
        lede={ind.tagline + ". " + ind.hero.title + (ind.documents ? ", with document intelligence." : ".")}
        chips={[
          ...ind.platforms,
          COMPLIANCE[ind.compliance].label,
          ...(landing ? ["Early package"] : []),
        ]}
      />

      {/* ---- Buyer + problem ------------------------------------------ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Who it&rsquo;s for
            </p>
            <p className="mt-5 text-lg leading-relaxed text-foreground/90">
              {ind.buyer}
            </p>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Connects to
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {ind.sources.map((s) => (
                <li
                  key={s}
                  className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              The problem
            </p>
            <div className="mt-5">
              <Bullets items={ind.problem} />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---- Hero analytic -------------------------------------------- */}
      <Section>
        <Reveal>
          <article className="card p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Headline analytic
            </p>
            <h2 className="text-silver mt-4 font-display text-3xl font-semibold tracking-tight">
              {ind.hero.title}
            </h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted">
              {ind.hero.body}
            </p>
            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/80">
                  What you see
                </p>
                <div className="mt-4">
                  <Bullets items={ind.hero.outputs} />
                </div>
              </div>
              {ind.includes && (
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/80">
                    Also in the package
                  </p>
                  <div className="mt-4">
                    <Bullets items={ind.includes} />
                  </div>
                </div>
              )}
            </div>
          </article>
        </Reveal>
      </Section>

      {/* ---- Flagship app (e.g. Beer Cart Ops) ------------------------ */}
      {ind.spotlight && (
        <Section id={ind.spotlight.eyebrow.toLowerCase().replace(/\s+/g, "-")}>
          <Reveal>
            <SpotlightCard spotlight={ind.spotlight} />
          </Reveal>
        </Section>
      )}

      {/* ---- ML and AI you can measure -------------------------------- */}
      {ind.mlQuality && <MlQualitySection />}

      {/* ---- Document intelligence ------------------------------------ */}
      {ind.documents && (
        <Section>
          <SectionHeading eyebrow="Document intelligence" title="Paperwork in, rows out.">
            {ind.documents.body}
          </SectionHeading>
          <Reveal delay={100}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {ind.documents.types.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>
      )}

      {/* ---- Compliance ----------------------------------------------- */}
      <Section>
        <Reveal>
          <ComplianceCard profile={ind.compliance} />
        </Reveal>
      </Section>

      {/* ---- Demos ---------------------------------------------------- */}
      <Section>
        <SectionHeading eyebrow="See it" title="Dashboards, AI Canvas and chat.">
          AI Canvas turns a plain-English request into a chart built from the
          data; chat answers questions and shows its sources. Demos run on
          generated sample data.{" "}
          {ind.demos.some((d) => d.kind === "preview") &&
            "Preview links are the next version, still being finished."}
        </SectionHeading>
        <div className="mt-12">
          <DemoLinks demos={ind.demos} />
        </div>
      </Section>

      {/* ---- Delivery ------------------------------------------------- */}
      {!landing && (
        <Section>
          <SectionHeading eyebrow="How delivery works" title="Run like software, not a one-off project.">
            Built on{" "}
            {ind.platforms.map((p, i) => (
              <span key={p}>
                {i > 0 && " or "}
                <Link
                  href={`/platforms/${PLATFORM_SLUG[p]}`}
                  className="text-foreground underline decoration-white/30 underline-offset-4 hover:decoration-white"
                >
                  {p}
                </Link>
              </span>
            ))}
            , in your own cloud account.
          </SectionHeading>
          <div className="mt-12">
            <DeliveryGrid />
          </div>
        </Section>
      )}

      {/* ---- Tiers ---------------------------------------------------- */}
      <Section>
        <SectionHeading eyebrow="Engagements" title="From assessment to a managed platform." />
        <div className="mt-12">
          <TierLadder highlight={ind.product} />
        </div>
      </Section>

      <ContactCta title={`Talk about ${ind.name.toLowerCase()} analytics.`} />
    </>
  );
}
