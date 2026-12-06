import type { Metadata } from "next"
import { ArrowRight, FileText } from "lucide-react"
import { Footer } from "@/components/footer"
import { ALT_BG, card, Eyebrow, gold, H1, H2, ink, muted, PAGE_BG, PRIMARY_BTN, serif, SiteHeader } from "@/components/site/ui"
import { OG_IMAGE, SITE_URL } from "@/lib/site-config"

const TITLE = "Real Court Papers Drafted With Ask AI Legal"
const DESCRIPTION =
  "Real motions and the signed court orders that granted them, with names and case numbers covered. See what the work looks like before you buy."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/court-papers" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/court-papers`, images: [OG_IMAGE] },
}

type Doc = { label: string; title: string; detail: string; slug: string; image?: string }

/** Pairs: what was filed, and the signed order that granted it. */
const WINS: { heading: string; result: string; filed: Doc; signed: Doc }[] = [
  {
    heading: "Default judgment",
    result: "Granted: the court entered judgment for $197,578.",
    filed: {
      label: "What was filed",
      title: "Motion for Entry of Default Judgment",
      detail: "Filed Feb 19, 2026 · first 2 pages",
      slug: "default-judgment-motion",
    },
    signed: {
      label: "What the court signed",
      title: "Default Judgment",
      detail: "Signed Feb 20, 2026 · amounts and signature page",
      slug: "default-judgment-signed",
      image: "default-judgment-amounts",
    },
  },
  {
    heading: "Order of default",
    result: "Granted: default entered against the defendant.",
    filed: {
      label: "What was filed",
      title: "Declaration Supporting the Default",
      detail: "Filed Feb 10, 2026 · first page",
      slug: "order-of-default-request",
    },
    signed: {
      label: "What the court signed",
      title: "Order Entering Default",
      detail: "Signed Feb 11, 2026 · full order",
      slug: "order-of-default-signed",
    },
  },
]

const MOTIONS: Doc[] = [
  {
    label: "Family law",
    title: "Motion for Temporary Spousal Maintenance",
    detail: "4 pages · facts, the legal factors and the request",
    slug: "spousal-maintenance-motion",
  },
  {
    label: "Family law",
    title: "Motion for Temporary Attorney Fees",
    detail: "4 pages · need, ability to pay and the request",
    slug: "attorney-fees-motion",
  },
]

function DocCard({ doc }: { doc: Doc }) {
  return (
    <a
      href={`/court-papers/${doc.slug}.pdf`}
      target="_blank"
      rel="noopener"
      className={`${card} group flex flex-col overflow-hidden transition hover:border-[#e8c98a]/40`}
    >
      <div className="h-64 overflow-hidden border-b border-white/[0.07] bg-white sm:h-80">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/court-papers/${doc.image ?? doc.slug}.jpg`}
          alt={`First page of the ${doc.title}, names covered`}
          className="w-full transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${gold} opacity-80`}>{doc.label}</p>
        <h3 className={`mt-2 font-semibold ${ink}`}>{doc.title}</h3>
        <p className={`mt-1 text-sm ${muted}`}>{doc.detail}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#e8c98a]">
          <FileText className="h-4 w-4" aria-hidden /> Open the PDF
        </span>
      </div>
    </a>
  )
}

export default function CourtPapersPage() {
  return (
    <div className={PAGE_BG}>
      <SiteHeader />
      <main>
        {/* 1. Intro */}
        <section className="relative overflow-hidden pb-12 pt-16 lg:pt-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,201,138,0.08),transparent_60%)]" />
          <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
            <Eyebrow>Real court papers</Eyebrow>
            <H1>
              The motion, <em className={gold}>and the order that granted it.</em>
            </H1>
            <p className={`mt-5 text-lg leading-relaxed ${muted}`}>
              Real papers from real cases, drafted by people representing themselves with Ask AI Legal. Names, case
              numbers and contact details are covered.
            </p>
          </div>
        </section>

        {/* 2. Wins: filed motion next to the signed order */}
        <section className={`border-t border-white/[0.06] ${ALT_BG} pb-10 pt-12`}>
          <div className="mx-auto max-w-5xl space-y-16 px-4 sm:px-6">
            {WINS.map((w) => (
              <div key={w.heading}>
                <H2>{w.heading}</H2>
                <p className="mt-4 inline-block rounded-full border border-[#e8c98a]/30 bg-[#e8c98a]/10 px-4 py-1.5 text-sm font-semibold text-[#e8c98a]">
                  {w.result}
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <DocCard doc={w.filed} />
                  <DocCard doc={w.signed} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. More motions */}
        <section className="border-t border-white/[0.06] pb-16 pt-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <H2>More motions drafted with Ask AI Legal</H2>
            <p className={`mt-4 max-w-2xl ${muted}`}>
              Two family law motions, each with the facts, the law and a clear request for the judge.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {MOTIONS.map((m) => (
                <DocCard key={m.slug} doc={m} />
              ))}
            </div>

            <div className="mt-14 flex flex-col gap-4 rounded-2xl border border-[#e8c98a]/25 bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className={`${serif} ${ink} text-2xl`}>Want papers like these for your case?</p>
                <p className={`mt-1 text-sm ${muted}`}>Write us your question. We answer by email, and you usually get a reply right back.</p>
              </div>
              <a href="/contact" className={`${PRIMARY_BTN} shrink-0`}>
                Ask your question <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
