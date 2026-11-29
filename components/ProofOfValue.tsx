import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialMetaBar, FAQItem, FAQSection, HowToData, HowToSection, PublicRouteFooter, SeoMeta } from './SeoMeta';

const metrics = [
  ['Technical crawl access', '100/100', 'Live read-only audit'],
  ['Structured data', '100/100', 'Connected @graph JSON-LD validation'],
  ['Entity clarity', '100/100', 'Organization, canonical and sameAs check'],
  ['Answer-ready structure', '100/100', 'Question headings and 40–60w BLUF answers'],
  ['Boost Round 2 DeepSEOAnalysis', '100/100 (AI Vis 99/100)', '29 Nov 2026 live verified report (9NRBC9Otde5q)'],
];

interface ScoreboardRow {
  tool: string;
  score: string;
  date: string;
  links: { label: string; href: string }[];
  note?: string;
  status: string;
  rerunUrl: string;
  rerunLabel: string;
}

const SCOREBOARD_ROWS: ScoreboardRow[] = [
  {
    tool: 'DeepSEOAnalysis (27 Nov Before -> After)',
    score: '89 -> 99 · AI Vis 73 -> 94',
    date: '27 Nov 2026',
    links: [
      { label: 'TcUilfilR5lb', href: 'https://deepseoanalysis.com/report/TcUilfilR5lb' },
      { label: 'xkKxi_u03qpV', href: 'https://deepseoanalysis.com/report/xkKxi_u03qpV' },
    ],
    status: 'Verified live',
    rerunUrl: 'https://deepseoanalysis.com/',
    rerunLabel: 'Re-run on deepseoanalysis.com',
  },
  {
    tool: 'DeepSEOAnalysis (Boost Round 2)',
    score: 'Overall 100/100 · AI Visibility 99/100',
    date: '29 Nov 2026',
    links: [{ label: '9NRBC9Otde5q', href: 'https://deepseoanalysis.com/report/9NRBC9Otde5q' }],
    status: 'Verified live',
    rerunUrl: 'https://deepseoanalysis.com/',
    rerunLabel: 'Re-run on deepseoanalysis.com',
  },
  {
    tool: 'AEO Toolkit (27 Nov Before -> After)',
    score: '88 Grade B -> 97 Grade A',
    date: '27 Nov 2026',
    links: [],
    note: 'PDF report — Re-run required (no shareable URL)',
    status: 'Re-run required',
    rerunUrl: 'https://lucas.advancelabs.dev/tools/audit',
    rerunLabel: 'Re-run on lucas.advancelabs.dev',
  },
  {
    tool: 'AEO Toolkit (Boost Round 2)',
    score: '100/100, Grade A (44/44 passed, 20 pages)',
    date: '29 Nov 2026',
    links: [],
    note: 'PDF report — Re-run required (no shareable URL)',
    status: 'Verified live',
    rerunUrl: 'https://lucas.advancelabs.dev/tools/audit',
    rerunLabel: 'Re-run on lucas.advancelabs.dev',
  },
  {
    tool: 'WebCrawler Pro (27 Nov Before -> After)',
    score: 'SEO 85 -> 100 · AEO 100/56 site-wide · GEO 15 -> 70',
    date: '27 Nov 2026',
    links: [
      { label: 'be9fdf2d-20261127-122704', href: 'https://webcrawler.pro/app/?scan=be9fdf2d-20261127-122704' },
      { label: 'f0463973-20261127-134152', href: 'https://webcrawler.pro/app/?scan=f0463973-20261127-134152' },
    ],
    status: 'Verified live',
    rerunUrl: 'https://webcrawler.pro/',
    rerunLabel: 'Re-run on webcrawler.pro',
  },
  {
    tool: 'WebCrawler Pro (Boost Round 2)',
    score: 'Site-wide SEO 100 · AEO 98 · GEO 86 (Homepage 100/100/85, 14 pages)',
    date: '29 Nov 2026',
    links: [
      { label: 'fa5fe373-20261129-033339', href: 'https://webcrawler.pro/app/?scan=fa5fe373-20261129-033339' },
    ],
    status: 'Verified live',
    rerunUrl: 'https://webcrawler.pro/',
    rerunLabel: 'Re-run on webcrawler.pro',
  },
];

const PROOF_HOWTO: HowToData = {
  name: 'How Before-and-After AEO Evidence Is Verified',
  description: 'Four transparent steps used to record baseline scores, deploy code fixes, and independently verify production improvements.',
  steps: [
    'Capture baseline scores across DeepSEOAnalysis, AEO Toolkit, and WebCrawler Pro before any edits.',
    'Deploy single-H1 semantic HTML, JSON-LD @graph entities, llms.txt manifests, and robots.txt crawler rules.',
    'Re-run third-party diagnostic tools against live production URLs and archive report IDs and timestamps.',
    'Publish exact before-and-after results—marking PDF-only runs as Re-run required when no shareable URL exists.',
  ],
};

const PROOF_FAQS: FAQItem[] = [
  {
    question: 'What did the 27 Nov and 29 Nov 2026 before-and-after audits show?',
    answer: 'On 27 Nov 2026, DeepSEOAnalysis rose 89→99 (AI Vis 73→94), AEO Toolkit rose 88 Grade B→97 Grade A, and WebCrawler Pro rose SEO 85→100 and GEO 15→70. On 29 Nov 2026 (Boost Round 2), DeepSEOAnalysis reached 100/100 (AI Vis 99/100), AEO Toolkit reached 100/100 Grade A (44/44 passed), and WebCrawler Pro reached site-wide SEO 100 / AEO 98 / GEO 86.',
  },
  {
    question: 'Why does AEO Toolkit show "Re-run required (no shareable URL)"?',
    answer: 'AEO Toolkit generates a local PDF export rather than a public permalink. To keep every proof claim strictly auditable, we disclose that PDF-only status honestly and link directly to the public tool so anyone can re-run a live check anytime.',
  },
  {
    question: 'Does a 99 or 100 technical score guarantee Google or ChatGPT rankings?',
    answer: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports. Technical scores confirm crawlability, schema validity, and answer structure—not commercial revenue outcomes.',
  },
  {
    question: 'How is Tier 01 payment tied to this verification process?',
    answer: 'Tier 01 costs ₹15,000 one-time with ₹0 advance (50% off ₹30,000 until 15 December 2026) and is billed only after live technical validation passes. Tier 02 (₹25,000/month) waives the ₹20,000 setup fee for Tier 01 clients.',
  },
];

export const ProofOfValue: React.FC = () => (
  <div className="min-h-screen bg-[#030712] font-sans text-slate-300">
    <SeoMeta
      title="Proof of Value: AI & AEO Audits | Raja AI Systems"
      description="Observed technical audit metrics, AEO readiness scores, and controlled pilot measurement criteria for QuickKitAI and Raja AI Systems."
      keywords="AI automation proof of value, AEO audit evidence, QuickKitAI benchmark, Raja AI Systems evidence, measured pilot metrics"
      canonical="https://quickkitai.com/proof-of-value"
      ogType="article"
      faq={PROOF_FAQS}
      howTo={PROOF_HOWTO}
    />

    <main className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Link to="/" className="text-sm font-bold text-amber-300 underline">← Back to Raja AI Systems</Link>
        <p className="mt-12 text-xs font-black uppercase tracking-[.25em] text-emerald-300">Evidence-first pilot proof</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-black tracking-tight text-white md:text-6xl">Proof of value for AI automation and AI visibility</h1>
        <EditorialMetaBar className="mt-4" />
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Raja AI Systems separates verified technical execution from business outcome claims. Below are the exact 27 Nov and 29 Nov 2026 before-and-after audit runs alongside clickable report links.</p>

        <div className="mt-8 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">TL;DR — Verified Audit Evidence</p>
          <p className="mt-2 text-sm leading-6 text-slate-200">
            Boost Round 2 live audits on 29 Nov 2026 recorded DeepSEOAnalysis 100/100 (AI Vis 99/100), AEO Toolkit 100/100 Grade A (44/44 passed across 20 pages), and WebCrawler Pro site-wide SEO 100, AEO 98, GEO 86 (Homepage 100/100/85 across 14 pages). Business ROI metrics remain marked pending until verified in a client pilot.
          </p>
        </div>

        <section className="mt-12">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-amber-300">Verified Audit Scoreboard · 27 Nov &amp; 29 Nov 2026</p>
              <h2 className="mt-1 text-2xl font-black text-white md:text-3xl">What do third-party audit tools measure before and after deployment?</h2>
            </div>
          </div>
          <p className="mb-5 max-w-4xl text-sm leading-6 text-slate-300">
            Independent third-party tools evaluate HTML semantics, schema @graph integrity, llms.txt readiness, and generative citation signals on live production URLs. Every run below records exact before-and-after scores, verifiable scan links, and re-run URLs.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-amber-300/25 bg-white/[0.03]">
            <table className="w-full min-w-[780px] text-left text-sm">
              <caption className="sr-only">Verified Audit Scoreboard on 27 Nov and 29 Nov 2026</caption>
              <thead className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-5 py-4">Tool</th>
                  <th className="px-5 py-4">Score</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Report</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {SCOREBOARD_ROWS.map((row) => (
                  <tr key={row.tool}>
                    <th scope="row" className="px-5 py-4 font-bold text-white">{row.tool}</th>
                    <td className="px-5 py-4 font-semibold text-emerald-300">{row.score}</td>
                    <td className="px-5 py-4 text-slate-300">{row.date}</td>
                    <td className="px-5 py-4 text-slate-300">
                      {row.links.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {row.links.map((l) => (
                            <a
                              key={l.href}
                              href={l.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-300 underline hover:text-emerald-200"
                            >
                              {l.label} <ExternalLink size={11} />
                            </a>
                          ))}
                        </div>
                      )}
                      {row.note && <div>{row.note}</div>}
                      <a
                        href={row.rerunUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-amber-300 underline hover:text-amber-200"
                      >
                        {row.rerunLabel} <ExternalLink size={11} />
                      </a>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                        row.status === 'Verified live'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'bg-amber-500/15 text-amber-200 border border-amber-500/30'
                      }`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/[.06] p-6"><p className="text-xs font-bold uppercase tracking-wider text-emerald-300">DeepSEOAnalysis (29 Nov)</p><p className="mt-3 text-5xl font-black text-white">100/100</p><p className="mt-3 text-sm leading-6 text-slate-400">Overall 100/100 &amp; AI Visibility 99/100 (Report 9NRBC9Otde5q).</p></div>
          <div className="rounded-2xl border border-white/10 bg-white/[.03] p-6"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">WebCrawler Pro (29 Nov)</p><p className="mt-3 text-5xl font-black text-white">100 / 98 / 86</p><p className="mt-3 text-sm leading-6 text-slate-400">Site-wide SEO 100, AEO 98, GEO 86 across 14 pages (Homepage 100/100/85).</p></div>
          <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[.06] p-6"><p className="text-xs font-bold uppercase tracking-wider text-amber-300">Business outcome proof</p><p className="mt-3 text-5xl font-black text-white">Pending</p><p className="mt-3 text-sm leading-6 text-slate-400">Lead, booking, revenue and time-saved metrics require a controlled pilot.</p></div>
        </section>

        <section className="mt-14 overflow-x-auto rounded-2xl border border-white/10 bg-white/[.03]">
          <table className="w-full min-w-[700px] text-left text-sm">
            <caption className="sr-only">QuickKitAI live AEO evidence</caption>
            <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
              <tr><th className="px-5 py-4">Metric</th><th className="px-5 py-4">Observed result</th><th className="px-5 py-4">Evidence type</th></tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {metrics.map(([name, result, evidence]) => (
                <tr key={name}>
                  <th scope="row" className="px-5 py-4 font-bold text-white">{name}</th>
                  <td className="px-5 py-4 text-emerald-200">{result}</td>
                  <td className="px-5 py-4 text-slate-400">{evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-14 grid gap-8 md:grid-cols-2">
          <article className="rounded-2xl border border-white/10 p-7">
            <h2 className="text-2xl font-black text-white">What will a controlled business pilot measure?</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              A controlled pilot isolates lead capture, qualification completion, first-response latency, CRM write accuracy, and attended site visits against a documented pre-automation baseline before any outcome claim is published.
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-400">
              <li>• Enquiries received and successfully captured</li>
              <li>• Qualification completeness and handoff quality</li>
              <li>• Site visits booked and attended (measured pilot targets)</li>
              <li>• CRM update accuracy and manual hours saved</li>
            </ul>
          </article>
          <article className="rounded-2xl border border-white/10 p-7">
            <h2 className="text-2xl font-black text-white">Why does Raja AI Systems avoid ranking or ROI guarantees?</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports. External search algorithms and customer purchase cycles remain outside any vendor’s control, aligning with{' '}
              <a href="https://www.ftc.gov/business-guidance" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
                FTC truthful-claim guidance
              </a>{' '}
              and{' '}
              <a href="https://www.nist.gov/ai" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
                NIST AI transparency principles
              </a>.
            </p>
          </article>
        </section>

        <HowToSection howTo={PROOF_HOWTO} />

        <FAQSection items={PROOF_FAQS} heading="Frequently asked questions about our audit evidence" />

        <section className="mt-14 rounded-2xl border border-amber-300/20 bg-amber-300/[.05] p-7">
          <h2 className="text-2xl font-black text-white">How does Tier 01 tie into verified audit proof?</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
            Tier 01 is ₹15,000 one-time, pay after live verified result (₹0 advance). Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly. Join by 15 December 2026 and your discounted price stays locked.
          </p>
          <Link to="/ai-visibility" className="mt-6 inline-flex text-sm font-black text-amber-300 underline">View AI Visibility plans →</Link>
        </section>
      </div>
    </main>

    <PublicRouteFooter />
  </div>
);
