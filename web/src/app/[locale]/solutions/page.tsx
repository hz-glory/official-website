import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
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
  return pageMeta(raw, dict.solutions.title, dict.solutions.sub, "/solutions");
}

export default async function SolutionsPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const labels =
    raw === "zh"
      ? {
          pain: "痛点",
          method: "我们的方法",
          deliverables: "交付物",
          fit: "适用客户",
          service: "自营交付能力",
          anchor: "选型要点",
          inquire: "前往询价",
        }
      : {
          pain: "Pain point",
          method: "Our approach",
          deliverables: "Deliverables",
          fit: "Best fit",
          service: "How we deliver",
          anchor: "Selection note",
          inquire: "Inquire",
        };

  return (
    <>
      <PageHero title={dict.solutions.title} sub={dict.solutions.sub} />

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{raw === "zh" ? "供给" : "Supply"}</p>
            <h2 className="heading mt-3 text-3xl sm:text-4xl">
              {dict.solutions.supplyTitle}
            </h2>
            <p className="lead mt-4 max-w-3xl">{dict.solutions.supplyBody}</p>
            <p className="mt-5 max-w-3xl text-sm text-[var(--ink-muted)]">
              {dict.solutions.metricNote}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-[color-mix(in_srgb,var(--bg-muted)_50%,transparent)]">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{raw === "zh" ? "产品族" : "Families"}</p>
            <h2 className="heading mt-3 text-3xl sm:text-4xl">
              {dict.solutions.familiesTitle}
            </h2>
            <p className="lead mt-4">{dict.solutions.familiesSub}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dict.solutions.families.map((family) => {
              const body = (
                <>
                  <p className="text-xs font-semibold tracking-wide text-[var(--orange)]">
                    {family.units}
                  </p>
                  <h3 className="serif mt-2 text-xl font-semibold">{family.name}</h3>
                  <p className="mt-3 text-sm text-[var(--ink-soft)]">{family.body}</p>
                  {family.href ? (
                    <p className="mt-4 text-sm font-semibold text-[var(--teal)]">
                      {labels.inquire} →
                    </p>
                  ) : null}
                </>
              );
              return (
                <Reveal key={family.name}>
                  {family.href ? (
                    <Link
                      href={localePath(raw, family.href)}
                      className="panel flex h-full flex-col p-5 transition hover:border-[var(--teal)]"
                    >
                      {body}
                    </Link>
                  ) : (
                    <article className="panel flex h-full flex-col p-5">{body}</article>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{raw === "zh" ? "交付" : "Delivery"}</p>
            <h2 className="heading mt-3 text-3xl sm:text-4xl">
              {dict.solutions.deliveryTitle}
            </h2>
            <p className="lead mt-4">{dict.solutions.deliverySub}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dict.solutions.deliveries.map((item) => (
              <Reveal key={item.code}>
                <article className="h-full border-t border-[var(--line)] pt-4">
                  <p className="mono text-xs text-[var(--orange)]">{item.code}</p>
                  <h3 className="serif mt-2 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-[var(--ink-soft)]">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-[color-mix(in_srgb,var(--bg-muted)_45%,transparent)]">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{raw === "zh" ? "核心产品" : "Core products"}</p>
            <h2 className="heading mt-3 text-3xl sm:text-4xl">
              {dict.solutions.productsTitle}
            </h2>
            <p className="lead mt-4">{dict.solutions.productsSub}</p>
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {dict.solutions.products.map((item) => (
              <Reveal key={item.name}>
                <article className="panel flex h-full flex-col p-6">
                  <p className="text-xs font-semibold tracking-wide text-[var(--orange)]">
                    {labels.anchor} · {item.anchor}
                  </p>
                  <h3 className="serif mt-3 text-2xl font-semibold">{item.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {item.body}
                  </p>
                  <p className="mt-4 text-sm text-[var(--ink-soft)]">
                    <span className="font-semibold text-[var(--ink)]">{labels.fit}：</span>
                    {item.fit}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container space-y-6">
          <Reveal>
            <p className="eyebrow">{labels.service}</p>
          </Reveal>
          {dict.solutions.items.map((item, i) => (
            <Reveal key={item.title}>
              <article className="panel grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.35fr_1fr]">
                <div>
                  <p className="mono text-xs text-[var(--orange)]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  {item.badge ? (
                    <p className="mt-3 inline-flex rounded-full border border-[var(--line)] px-2.5 py-0.5 text-xs font-semibold text-[var(--teal)]">
                      {item.badge}
                    </p>
                  ) : null}
                  <h2 className="serif mt-3 text-2xl font-semibold leading-snug">
                    {item.title}
                  </h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[var(--teal)]">
                      {labels.pain}
                    </p>
                    <p className="mt-2 text-sm text-[var(--ink-soft)]">{item.pain}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[var(--teal)]">
                      {labels.method}
                    </p>
                    <p className="mt-2 text-sm text-[var(--ink-soft)]">{item.method}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[var(--teal)]">
                      {labels.deliverables}
                    </p>
                    <p className="mt-2 text-sm text-[var(--ink-soft)]">
                      {item.deliverables}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[var(--teal)]">
                      {labels.fit}
                    </p>
                    <p className="mt-2 text-sm text-[var(--ink-soft)]">{item.fit}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <SectionCTA
        locale={raw}
        title={dict.sectionCta.title}
        sub={dict.sectionCta.sub}
        primaryLabel={dict.cta.pilot}
        primaryHref="/contact?intent=pilot&from=solutions"
        secondaryLabel={dict.home.pilot.secondaryCta}
        secondaryHref="/pilot"
        eventSource="solutions"
      />
    </>
  );
}
