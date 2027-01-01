import Link from "next/link";

import { Reveal } from "@/components/Reveal";
import {
  COMPLIANCE,
  DELIVERY,
  ML_QUALITY,
  TIERS,
  type Compliance,
  type DemoLink,
  type Industry,
} from "@/lib/offer";

/** Mono eyebrow + silver heading, the same pairing the home page uses. */
export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
        {eyebrow}
      </p>
      <h2 className="text-silver mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children && (
        <div className="mt-5 max-w-2xl leading-relaxed text-muted">
          {children}
        </div>
      )}
    </Reveal>
  );
}

/** Page-top header for the Platforms and Industries pages. */
export function PageHeader({
  crumbs,
  title,
  lede,
  chips,
}: {
  crumbs: { href: string; label: string }[];
  title: string;
  lede: string;
  chips?: string[];
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-36">
      <Reveal>
        <nav
          aria-label="Breadcrumb"
          className="font-mono text-xs tracking-tight text-muted"
        >
          {crumbs.map((c, i) => (
            <span key={c.href}>
              {i > 0 && <span className="mx-2 text-muted/50">/</span>}
              <Link href={c.href} className="hover:text-foreground">
                {c.label}
              </Link>
            </span>
          ))}
        </nav>
      </Reveal>
      <Reveal delay={60}>
        <h1 className="text-silver mt-8 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
          {title}
        </h1>
      </Reveal>
      <Reveal delay={120}>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
          {lede}
        </p>
      </Reveal>
      {chips && chips.length > 0 && (
        <Reveal delay={180}>
          <ul className="mt-8 flex flex-wrap gap-2">
            {chips.map((c) => (
              <li
                key={c}
                className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </section>
  );
}

export function Section({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16">
      {children}
    </section>
  );
}

/** A bulleted list in the site's muted style. */
export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-muted">
          <span
            aria-hidden="true"
            className="mt-[0.6rem] h-px w-3 shrink-0 bg-white/40"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ComplianceCard({ profile }: { profile: Compliance }) {
  const c = COMPLIANCE[profile];
  return (
    <article className="card p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display text-xl font-semibold tracking-tight">
          {c.label}
        </h3>
        <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
          Compliance posture
        </span>
      </div>
      <p className="mt-4 leading-relaxed text-foreground/90">{c.summary}</p>
      <div className="mt-6">
        <Bullets items={c.points} />
      </div>
    </article>
  );
}

export function DemoLinks({ demos }: { demos: DemoLink[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {demos.map((d, i) => (
        <Reveal key={d.href} delay={i * 80}>
          <a
            href={d.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group card flex h-full flex-col p-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-xl font-semibold tracking-tight">
                {d.label}
              </h3>
              <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                {d.kind === "preview" ? "Preview" : "Live"}
              </span>
            </div>
            {d.note && (
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                {d.note}
              </p>
            )}
            <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors group-hover:text-white">
              {d.href.replace("https://", "")}
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                &rarr;
              </span>
            </span>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

/** "ML and AI you can measure": model lifecycle, evals, quality dashboards. */
export function MlQualitySection() {
  return (
    <Section id="ml-ai-quality">
      <SectionHeading eyebrow={ML_QUALITY.eyebrow} title={ML_QUALITY.title}>
        {ML_QUALITY.intro}
      </SectionHeading>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {ML_QUALITY.pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 80}>
            <article className="card flex h-full flex-col p-8">
              <span className="font-mono text-xs text-muted">{p.label}</span>
              <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">
                {p.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
              <div className="mt-6 text-sm">
                <Bullets items={p.points} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** A flagship operational app inside an industry package, with a demo link. */
export function SpotlightCard({
  spotlight,
}: {
  spotlight: NonNullable<Industry["spotlight"]>;
}) {
  return (
    <article className="card p-8 sm:p-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
        {spotlight.eyebrow}
      </p>
      <h2 className="text-silver mt-4 font-display text-3xl font-semibold tracking-tight">
        {spotlight.title}
      </h2>
      <p className="mt-5 max-w-3xl leading-relaxed text-muted">
        {spotlight.body}
      </p>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Bullets items={spotlight.points} />
        {spotlight.question && (
          <div className="self-start rounded-xl border border-line bg-white/[0.02] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/80">
              Ask the copilot
            </p>
            <p className="mt-4 font-display text-xl leading-snug text-foreground/90">
              &ldquo;{spotlight.question}&rdquo;
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              The answer names the sections, the carts and the expected sales,
              and shows the forecast and plan it came from.
            </p>
          </div>
        )}
      </div>
      <a
        href={spotlight.href}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-secondary mt-10"
      >
        {spotlight.linkLabel}
        <span aria-hidden="true" className="ml-1.5">
          &rarr;
        </span>
      </a>
    </article>
  );
}

export function DeliveryGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {DELIVERY.map((d, i) => (
        <Reveal key={d.title} delay={i * 80}>
          <article className="card h-full p-8">
            <h3 className="font-display text-lg font-semibold tracking-tight">
              {d.title}
            </h3>
            <p className="mt-3 leading-relaxed text-muted">{d.body}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function TierLadder({ highlight }: { highlight?: string }) {
  return (
    <div className="grid gap-6 md:grid-cols-4">
      {TIERS.map((t, i) => (
        <Reveal key={t.name} delay={i * 80}>
          <article className="card flex h-full flex-col p-7">
            <span className="font-mono text-xs text-muted">{t.step}</span>
            <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">
              {t.name}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              {t.name === "Subscriptions" && highlight
                ? `${t.body} For this industry: ${highlight}.`
                : t.body}
            </p>
            {i < TIERS.length - 1 && (
              <span
                aria-hidden="true"
                className="mt-5 font-mono text-xs text-muted/60"
              >
                then &rarr;
              </span>
            )}
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function IndustryCard({
  industry,
  delay = 0,
}: {
  industry: Industry;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <Link
        href={`/industries/${industry.slug}`}
        className="group card flex h-full flex-col p-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold tracking-tight">
            {industry.name}
          </h3>
          <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
            {COMPLIANCE[industry.compliance].label}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground/80">{industry.tagline}</p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
          {industry.hero.title}
          {industry.documents ? " · Document intelligence" : ""}
        </p>
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="font-mono text-[11px] text-muted">
            {industry.platforms.join(" · ")}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-muted transition-colors group-hover:text-white">
            Read more
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            >
              &rarr;
            </span>
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

/** Closing call to action, shared by every new page. */
export function ContactCta({ title }: { title: string }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 text-center">
      <div className="rule mb-20" />
      <Reveal>
        <h2 className="text-chromatic mx-auto max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="mx-auto mt-6 max-w-lg text-lg text-muted">
          Start with an assessment. You will know what it takes before you
          commit to building it.
        </p>
      </Reveal>
      <Reveal delay={180}>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="mailto:pneiman1@gmail.com" className="btn btn-primary">
            pneiman1@gmail.com
          </a>
          <Link href="/industries" className="btn btn-secondary">
            All industries
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
