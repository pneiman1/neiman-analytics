import type { Metadata } from "next";

import {
  ContactCta,
  IndustryCard,
  PageHeader,
  Section,
  SectionHeading,
  TierLadder,
} from "@/components/OfferSections";
import { INDUSTRIES } from "@/lib/offer";

export const metadata: Metadata = {
  title: "Industries — Neiman Analytics",
  description:
    "Industry analytics packages on Databricks and Microsoft Fabric: manufacturing and distribution, healthcare, hospitality, retail, financial services, venues and events, consumer goods and insurance.",
};

export default function IndustriesIndex() {
  const full = INDUSTRIES.filter((i) => i.depth === "full");
  const landing = INDUSTRIES.filter((i) => i.depth === "landing");

  return (
    <>
      <PageHeader
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/industries", label: "Industries" },
        ]}
        title="Analytics that already speaks your industry."
        lede="Each industry package brings a ready data model, one headline analytic that pays for the project, dashboards, plain-English questions over your data and the compliance controls your sector expects. We connect it to your systems instead of starting from a blank page."
      />

      <Section>
        <SectionHeading eyebrow="Industry packages" title="Ready to deploy." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {full.map((ind, i) => (
            <IndustryCard key={ind.slug} industry={ind} delay={i * 60} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Also available" title="Early packages.">
          The data model and headline analytic are defined and a sample
          dataset is ready; dashboards are built with the first client.
        </SectionHeading>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {landing.map((ind, i) => (
            <IndustryCard key={ind.slug} industry={ind} delay={i * 60} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Engagements" title="From assessment to a managed platform." />
        <div className="mt-12">
          <TierLadder />
        </div>
      </Section>

      <ContactCta title="Don't see your industry?" />
    </>
  );
}
