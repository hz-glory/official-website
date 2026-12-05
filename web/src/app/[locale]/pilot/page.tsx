import Link from "next/link";
import { notFound } from "next/navigation";
import { PilotFacts } from "@/components/PilotFacts";
import { Reveal } from "@/components/Reveal";
import { SectionCTA } from "@/components/SectionCTA";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = getDictionary(raw);
  return pageMeta(raw, dict.pilot.title, dict.pilot.sub, "/pilot");
}

export default async function PilotPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <>
      <section className="pilot-hero">
        <div className="pilot-hero-glow" aria-hidden="true" />
        <div className="container relative max-w-4xl pt-10 pb-14 sm:pt-14 sm:pb-16">
          <p className="eyebrow pilot-rise">{dict.pilot.eyebrow}</p>
          <h1 className="heading pilot-rise pilot-rise-delay mt-5 text-4xl sm:text-5xl md:text-[3.25rem]">
            {dict.pilot.title}
          </h1>
          <p className="pilot-rise pilot-rise-delay-2 serif mt-6 max-w-3xl text-2xl font-medium leading-snug text-[var(--ink)] sm:text-3xl">
            {dict.pilot.tagline}
          </p>
          <p className="pilot-rise pilot-rise-delay-2 lead mt-5 max-w-3xl">
            {dict.pilot.intro}
          </p>
          <div className="pilot-rise pilot-rise-delay-3 mt-8 flex flex-wrap gap-3">
            <Link
              href={localePath(raw, "/contact?intent=pilot&from=pilot-page")}
              className="btn btn-primary"
            >
              {dict.cta.pilot}
            </Link>
            <a href="#process" className="btn btn-secondary">
              {dict.pilot.processTitle}
            </a>
          </div>
        </div>
      </section>

      <section className="section-tight border-y border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-muted)_55%,transparent)]">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{dict.pilot.factsTitle}</p>
          </Reveal>
          <Reveal>
            <PilotFacts facts={dict.pilot.facts} className="mt-8" />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{raw === "zh" ? "能力" : "Capabilities"}</p>
            <h2 className="heading mt-3 text-3xl sm:text-4xl">{dict.pilot.servicesTitle}</h2>
            <p className="lead mt-4">{dict.pilot.servicesSub}</p>
          </Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {dict.pilot.services.map((service, index) => (
              <Reveal key={service.title}>
                <article className="border-t border-[var(--line)] pt-5">
                  <p className="mono text-xs text-[var(--orange)]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="serif mt-2 text-2xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {service.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="process"
        className="section scroll-mt-24 bg-[color-mix(in_srgb,var(--bg-muted)_45%,transparent)]"
      >
        <div className="container">
          <Reveal>
            <p className="eyebrow">{raw === "zh" ? "流程" : "Process"}</p>
            <h2 className="heading mt-3 text-3xl sm:text-4xl">{dict.pilot.processTitle}</h2>
            <p className="lead mt-4">{dict.pilot.processSub}</p>
          </Reveal>
          <div className="relative mt-12 grid gap-6 md:grid-cols-5">
            <div className="flow-line pointer-events-none absolute top-[1.15rem] right-6 left-6 hidden md:block" />
            {dict.pilot.process.map((step, index) => (
              <Reveal key={step.title}>
                <article className="relative">
                  <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] text-sm font-semibold text-[var(--teal)]">
                    {index + 1}
                  </div>
                  <h3 className="serif text-lg font-semibold leading-snug">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {step.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">{raw === "zh" ? "团队" : "Team"}</p>
            <h2 className="heading mt-3 text-3xl">{dict.pilot.teamTitle}</h2>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-[var(--ink-soft)]">
              {dict.pilot.teamBody}
            </p>
          </Reveal>
          <Reveal>
            <div className="border-l-2 border-[var(--orange)] pl-5 sm:pl-6">
              <p className="eyebrow">{raw === "zh" ? "引荐" : "Referrals"}</p>
              <h2 className="heading mt-3 text-2xl sm:text-3xl">
                {dict.pilot.referralTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-soft)]">
                {dict.pilot.referralBody}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <SectionCTA
        locale={raw}
        title={dict.pilot.ctaTitle}
        sub={dict.pilot.ctaSub}
        primaryLabel={dict.cta.pilot}
        primaryHref="/contact?intent=pilot&from=pilot-cta"
        secondaryLabel={dict.cta.methodology}
        secondaryHref="/about#methodology"
        eventSource="pilot"
      />
    </>
  );
}
