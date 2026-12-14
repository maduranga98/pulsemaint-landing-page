import Link from "next/link";
import { Corners, Footer, Navbar, SectionLabel } from "../marketing-components";
import { breadcrumbJsonLd, jsonLdHtml, pageMetadata } from "../page-metadata";
import { FEATURES_PAGE_UPDATED, MODULES, SITE_NAME, SITE_URL } from "../site-data";

const TITLE = "Firmicore Features: Modules for Factory Teams";
const DESCRIPTION =
  "Explore Firmicore's modules for work orders, PM scheduling, parts inventory and shift handover, built for factory floors.";
const PATH = "/features/";
const PAGE_URL = `${SITE_URL}${PATH}`;

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/**
 * How one event moves through the modules. Every step restates a capability
 * already listed in MODULES, so the page adds context, not new claims.
 */
const WORKFLOW: { step: string; title: string; body: string; href: string }[] = [
  {
    step: "1",
    title: "An operator reports a fault",
    body: "Scanning the machine's QR code opens a breakdown report, and Guided Triage walks the operator through a branching, multilingual troubleshooting tree before a technician arrives.",
    href: "#guided-triage",
  },
  {
    step: "2",
    title: "The breakdown becomes a work order",
    body: "The breakdown is tracked by severity, type and root cause, then moves through the work order lifecycle from Draft to Closed with checklists, time segments and supervisor sign-off.",
    href: "#work-orders",
  },
  {
    step: "3",
    title: "Parts and contractors are pulled in",
    body: "Technicians request spare parts from the catalog through the approval workflow, and outside contractors are tracked and rated on the same job.",
    href: "#inventory-and-parts",
  },
  {
    step: "4",
    title: "Preventive maintenance reduces repeats",
    body: "Calendar- or meter-based PM schedules and the compliance dashboard keep recurring work planned instead of reactive.",
    href: "#preventive-maintenance",
  },
  {
    step: "5",
    title: "Handover and reporting close the loop",
    body: "Open work orders, ongoing breakdowns and low-stock alerts compile into the shift handover, and the KPI dashboard and MOE score roll the results up for managers.",
    href: "#shift-handovers",
  },
];

const FEATURE_FAQS: { q: string; a: string }[] = [
  {
    q: "What modules does Firmicore include?",
    a: `Firmicore has ${MODULES.length} core modules: ${MODULES.map((m) => m.name).join(", ")}. The platform has 20+ feature modules in total and 9 role workspaces, from plant manager to trainee.`,
  },
  {
    q: "Can operators report breakdowns without a technician?",
    a: "Yes. Operators scan the machine's QR code to open a breakdown report, and Guided Triage gives them a branching troubleshooting tree to follow before a technician arrives. Supervisors author the trees with a built-in tool.",
  },
  {
    q: "Does Firmicore support preventive maintenance schedules?",
    a: "Yes. Preventive maintenance schedules can be calendar-based or meter-based, shown on a PM calendar, and tracked on a compliance dashboard with per-machine and per-technician trends.",
  },
  {
    q: "Which reports and exports are available?",
    a: "Reports & Analytics covers 15+ report types with one-click export to PDF, Excel and Google Sheets, plus a cross-module KPI dashboard.",
  },
  {
    q: "Are all modules included in the free trial?",
    a: "Every new company gets a 7-day free trial with every feature. Plan limits for machines and users are on the pricing page.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: TITLE,
    description: DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#software` },
    dateModified: FEATURES_PAGE_UPDATED,
    inLanguage: "en",
  },
  breadcrumbJsonLd("Features", PATH),
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${PAGE_URL}#faq`,
    mainEntity: FEATURE_FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${PAGE_URL}#modules`,
    name: `${SITE_NAME} core modules`,
    numberOfItems: MODULES.length,
    itemListElement: MODULES.map(({ name, body, slug }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      description: body,
      url: `${PAGE_URL}#${slug}`,
    })),
  },
];

export default function FeaturesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <Navbar />
      <main>
        <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16">
          <div className="bp-grid absolute inset-0 opacity-40" />
          <div className="absolute inset-0 bg-[radial-gradient(800px_500px_at_85%_-10%,rgba(0,194,255,0.18),transparent_60%)]" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-mono text-[12px] text-ink-mute">
              <Link href="/" className="hover:text-pulse">{SITE_NAME}</Link>
              <span>/</span>
              <span className="text-pulse">Features</span>
            </nav>
            <div className="max-w-3xl">
              <SectionLabel>Core modules</SectionLabel>
              <h1 className="mt-5 font-sora text-[42px] font-bold leading-[1.04] sm:text-[58px]">
                Modules for factory teams, <span className="text-pulse">one connected system.</span>
              </h1>
              <p className="mt-5 text-[17px] leading-relaxed text-ink-dim">
                {MODULES.length} core modules cover the work a maintenance team does every shift, from the machine
                register to work orders, preventive maintenance, spare parts and shift handover. Each one links to the
                guide or definition that explains the idea behind it.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map(({ num, slug, name, body, link }) => (
              <article key={slug} id={slug} className="lift relative scroll-mt-24 rounded-xl border border-white/8 bg-navy-800/40 p-6 hover:border-pulse/30">
                <Corners />
                <div className="font-mono text-[12px] font-bold tracking-wide text-pulse">{num}</div>
                <h2 className="mt-3 font-sora text-[16.5px] font-bold text-ink">{name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">{body}</p>
                <Link href={link.href} className="mt-4 inline-block text-[13px] font-medium text-pulse">
                  {link.label} →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl border-t border-white/8 px-5 py-16 sm:px-8">
          <SectionLabel>How the modules connect</SectionLabel>
          <h2 className="mt-4 max-w-2xl font-sora text-[30px] font-bold leading-tight sm:text-[38px]">
            From a reported fault to <span className="text-pulse">a closed work order.</span>
          </h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WORKFLOW.map(({ step, title, body, href }) => (
              <li key={step} className="rounded-xl border border-white/8 bg-navy-800/40 p-5">
                <div className="font-mono text-[12px] font-bold tracking-wide text-pulse">Step {step}</div>
                <h3 className="mt-2 font-sora text-[15px] font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">{body}</p>
                <Link href={href} className="mt-3 inline-block text-[13px] font-medium text-pulse">
                  See the module →
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="mx-auto max-w-7xl border-t border-white/8 px-5 py-16 sm:px-8">
          <SectionLabel>Questions</SectionLabel>
          <h2 className="mt-4 max-w-2xl font-sora text-[30px] font-bold leading-tight sm:text-[38px]">
            Feature <span className="text-pulse">questions, answered.</span>
          </h2>
          <dl className="mt-8 grid max-w-3xl gap-6">
            {FEATURE_FAQS.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-sora text-[16px] font-bold text-ink">{q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-dim">{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mx-auto max-w-7xl border-t border-white/8 px-5 py-16 sm:px-8">
          <SectionLabel>Next step</SectionLabel>
          <h2 className="mt-4 max-w-2xl font-sora text-[30px] font-bold leading-tight sm:text-[38px]">
            See which plan <span className="text-pulse">covers the modules you need.</span>
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/pricing/" className="btn-glow rounded-lg bg-power px-5 py-3 font-medium text-white">
              See full pricing
            </Link>
            <Link href="/#book-demo" className="rounded-lg border border-white/15 px-5 py-3 font-medium text-ink transition hover:border-pulse/50 hover:text-pulse">
              Book a demo
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
