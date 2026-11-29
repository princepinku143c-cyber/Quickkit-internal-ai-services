import React from 'react';
import { ArrowRight, Check, ExternalLink, Eye, Rocket, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialMetaBar, FAQItem, FAQSection, HowToData, HowToSection, PublicRouteFooter, SeoMeta } from './SeoMeta';

const plans = [
  {
    name: 'Tier 01 — AI Technical Foundation & Schema Fix',
    regular: '₹30,000 one-time',
    offer: '₹15,000 one-time (₹0 advance)',
    suffix: 'Pay after live verified result · zero monthly maintenance fee',
    icon: Eye,
    description:
      'Complete code architecture overhaul to make your website readable, verified, and eligible for Google Rich Snippets and AI Search discovery. Pay ₹15,000 only after we deliver a live Google Rich Results 100% Valid Pass.',
    items: [
      'Tier 01: ₹15,000 one-time, pay after live verified result (₹0 advance)',
      'Enterprise JSON-LD Schema Architecture (Organization, LocalBusiness, FAQPage, Article, HowTo)',
      'Autonomous AI Crawler Ingestion Protocols (llms.txt, llms-full.txt, robots.txt)',
      'Core Web Vitals & Asset Latency Compression (Measured target <1.5s load speed)',
      'Google Rich Results Official Validation Certificate (100% Valid Pass)',
      'Google Search Console & Canonical Sitemap Indexing Submission',
    ],
  },
  {
    name: 'Tier 02 — AI Search Growth & Autonomous Sentinel',
    regular: '₹50,000/month + ₹40,000 setup',
    offer: '₹25,000/month + ₹20,000 setup (₹0 setup for Tier 01 clients)',
    suffix: 'Month 1 paid after live report · Month 2+ start-of-month advance · zero lock-in',
    icon: Rocket,
    featured: true,
    description:
      'Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly. Continuous AI citation monitoring across ChatGPT, Perplexity, Gemini, and Claude with customizable scope and zero lock-in.',
    items: [
      'Tier 02: ₹25,000/month + ₹20,000 setup (waived for Tier 01 clients)',
      'Month 1 paid after live report delivery; Month 2+ start-of-month advance; zero lock-in',
      'Automated Daily Health & AI Indexing Sentinel (30-day rolling audit log)',
      'Multi-Engine Citation Tracking (ChatGPT, Perplexity, Gemini, Claude)',
      'Continuous Entity Schema Expansions & customizable scope per sprint',
      'Bi-Weekly Executive Proof & Verification Audit Reports',
    ],
  },
  {
    name: 'Tier 03 — Multi-Location Enterprise AEO',
    regular: '₹1,00,000 setup + ₹1,50,000/month',
    offer: '₹50,000 setup + ₹75,000/month',
    suffix: 'custom regional scope · zero lock-in',
    icon: ShieldCheck,
    description:
      'For multi-city developers, healthcare networks, or regional franchises requiring multi-branch entity mapping and dedicated AI citation monitoring.',
    items: [
      'Everything in Tier 02 AI Search Growth & Sentinel',
      'Multi-City & Multi-Branch Schema Entity Clustering',
      'High-Volume Prompt & Geo-Fenced Tracking (100+ prompts/month)',
      'Role-Based Staging, Tenant-Isolated Evidence & Priority SLA',
      'Dedicated Technical Engineering Support',
    ],
  },
];

const AEO_HOWTO: HowToData = {
  name: 'How the Tier 01 Pay-After-Result AEO Audit and Fix Works',
  description: 'A four-step engineering workflow from baseline diagnostic to live verified Google Rich Results pass with zero advance.',
  steps: [
    'Run a baseline crawl, TTFB speed check, llms.txt check, and JSON-LD @graph inspection across your live URLs.',
    'Stage fixes for robots.txt, llms.txt, llms-full.txt, canonical tags, single-H1 structure, and connected JSON-LD schema.',
    'Verify every modified page live in Google Rich Results Test, DeepSEOAnalysis, and WebCrawler Pro with before-and-after scores.',
    'Settle the ₹15,000 Tier 01 invoice only after live verification passes, with optional Tier 02 retainer upgrade (₹20,000 setup waived).',
  ],
};

const AEO_FAQS: FAQItem[] = [
  {
    question: 'What is AI visibility and Answer Engine Optimization (AEO)?',
    answer: 'AI visibility and AEO structure your website code, JSON-LD entity graph, llms.txt manifests, and concise 40–60 word BLUF answers so search engines and AI systems such as ChatGPT, Perplexity, Gemini, and Claude can accurately parse, attribute, and cite your business.',
  },
  {
    question: 'How does Tier 01 pay-after-verified-result pricing work?',
    answer: 'Tier 01 costs ₹15,000 one-time with ₹0 advance, discounted 50% from the ₹30,000 regular rate until 15 December 2026. You pay only after we deliver verifiable live fixes passing Google Rich Results validation and crawler checks, with zero monthly maintenance fees.',
  },
  {
    question: 'Do Tier 01 clients pay the ₹20,000 Tier 02 setup fee?',
    answer: 'No. Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly. For Tier 02, Month 1 is paid after live report delivery and Month 2+ is billed in advance with zero lock-in.',
  },
  {
    question: 'Do you guarantee ChatGPT rankings, citations, or lead volume?',
    answer: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports. Every engagement records measurable technical metrics, schema validation status, and observed citation snapshots honestly.',
  },
];

export const AIVisibility: React.FC = () => (
  <>
    <SeoMeta
      title="AI Visibility & AEO Services India | QuickKitAI"
      description="Evidence-first AEO & AI visibility for ChatGPT, Perplexity, Gemini & Google. Tier 01 ₹15,000 pay after live verified result (₹0 advance)."
      keywords="AEO services India, AI visibility services, GEO agency India, llms.txt implementation, JSON-LD schema audit, ChatGPT citation optimization, QuickKitAI, Raja AI Systems"
      canonical="https://quickkitai.com/ai-visibility"
      ogType="article"
      faq={AEO_FAQS}
      howTo={AEO_HOWTO}
    />
    <div className="min-h-screen bg-[#050608] text-slate-100 selection:bg-amber-200/20">
      <main>
        <section className="relative overflow-hidden border-b border-white/8 bg-grid pt-24 pb-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(59,130,246,.18),transparent_38%),radial-gradient(circle_at_80%_30%,rgba(245,158,11,.12),transparent_34%)]" />
          <div className="relative container mx-auto max-w-6xl px-5 md:px-8">
            <Link to="/" className="text-xs font-black uppercase tracking-[.25em] text-slate-400 hover:text-white">
              ← Raja AI Systems
            </Link>
            <div className="mt-8 max-w-4xl">
              <p className="text-xs font-black uppercase tracking-[.3em] text-amber-300">AI visibility and AEO services · India</p>
              <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
                Be easier to discover, understand and cite.
              </h1>
              <EditorialMetaBar className="mt-4" />
              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
                Evidence-first visibility engineering for ChatGPT, Perplexity, Gemini, Claude, and Google surfaces. We measure the baseline, ship verified technical schema and crawler files, and invoice Tier 01 only after a live Google Rich Results pass.
              </p>

              <div className="mt-6 rounded-2xl border border-amber-300/35 bg-amber-300/[0.08] p-5 space-y-2.5">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Transparent AEO Commercial Terms · Offer Ends 15 December 2026</p>
                <p className="text-base font-bold text-white">
                  Tier 01: ₹15,000 one-time, pay after live verified result (₹0 advance). Tier 02: ₹25,000/month + ₹20,000 setup.
                </p>
                <p className="text-sm leading-6 text-emerald-200 font-semibold">
                  Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly.
                </p>
                <p className="text-sm leading-6 text-slate-200">
                  50% off for a limited period — Tier 01 ₹15,000 instead of ₹30,000, Tier 02 ₹25,000/month instead of ₹50,000/month. Join by 15 December 2026 and your discounted price stays locked — no future price hike for you. After the deadline, regular pricing applies — ₹30,000 one-time for Tier 01 and ₹50,000/month for Tier 02.
                </p>
                <p className="text-xs leading-6 text-slate-300">
                  We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] p-5">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">TL;DR — Key Takeaways</p>
                <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-200">
                  <li>• <strong>Pay-After-Result Tier 01:</strong> ₹15,000 one-time, ₹0 advance, settled only after live Google Rich Results validation.</li>
                  <li>• <strong>Tier 02 Waiver &amp; Billing:</strong> ₹20,000 setup waived for Tier 01 clients; Month 1 paid after live report delivery, Month 2+ start-of-month advance, zero lock-in, customizable scope.</li>
                  <li>• <strong>Verified Benchmark:</strong> QuickKitAI improved DeepSEOAnalysis 89→99, AI Visibility 73→94, WebCrawler Pro SEO 85→100, and GEO 15→70 on 27 Nov 2026.</li>
                  <li>• <strong>No False Promises:</strong> We do not guarantee rankings, citations, leads or revenue; we guarantee the work, verified live with before-and-after reports.</li>
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-black text-slate-950 hover:bg-slate-100">
                  Start with an audit <ArrowRight size={16} />
                </Link>
                <a href="#plans" className="inline-flex items-center rounded-xl border border-white/15 px-5 py-3 text-sm font-black text-white hover:bg-white/5">
                  Compare Tier 01 &amp; Tier 02
                </a>
                <Link to="/proof-of-value" className="inline-flex items-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-sm font-black text-emerald-200 hover:bg-emerald-400/20">
                  Inspect Audit Scoreboard
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto max-w-6xl px-5 py-16 md:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            <article className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-black text-white">What is AI visibility and AEO?</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                AI visibility and Answer Engine Optimization prepare your site so ChatGPT, Perplexity, Gemini, Claude, and Google understand your entity, pricing, and workflows. Clear JSON-LD graphs, llms.txt files, and direct 40–60 word BLUF answers reduce ambiguity and improve accurate machine citation.
              </p>
            </article>
            <article className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-black text-white">How much do Tier 01 and Tier 02 cost?</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Until 15 December 2026, Tier 01 is ₹15,000 one-time with ₹0 advance (regular ₹30,000). Tier 02 is ₹25,000/month instead of ₹50,000/month, and its ₹20,000 setup fee is waived for Tier 01 clients. Month 1 is paid after live report delivery.
              </p>
            </article>
            <article className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-black text-white">How do we verify results before billing?</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Every implementation is audited before and after deployment using Google Rich Results Test, DeepSEOAnalysis, and WebCrawler Pro. We record timestamped HTTP 200 status across all 14 sitemap routes, schema @graph validation, and crawler logs before issuing the Tier 01 invoice.
              </p>
            </article>
            <article className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-black text-white">Why does Tier 02 have zero lock-in?</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Retainers should earn renewal through transparent evidence. Tier 02 runs on a 30-day rolling cycle with customizable scope, Month 1 billed only after live report delivery, and Month 2+ in start-of-month advance—with no multi-quarter contracts or hidden cancellation fees.
              </p>
            </article>
          </div>
        </section>

        <section id="plans" className="container mx-auto max-w-6xl px-5 pb-20 md:px-8">
          <div className="mb-10 max-w-4xl">
            <p className="text-xs font-black uppercase tracking-[.25em] text-blue-300">Choose the right level · Valid through 15 December 2026</p>
            <h2 className="mt-3 text-3xl font-black md:text-5xl">Three plans. One evidence-led system.</h2>
            <p className="mt-4 text-slate-200 font-semibold">
              Tier 01: ₹15,000 one-time, pay after live verified result (₹0 advance). Tier 02: ₹25,000/month + ₹20,000 setup.
            </p>
            <p className="mt-2 text-sm text-emerald-300 font-semibold">
              Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly.
            </p>
            <p className="mt-2 text-sm text-slate-300">
              50% off for a limited period — Tier 01 ₹15,000 instead of ₹30,000, Tier 02 ₹25,000/month instead of ₹50,000/month. Join by 15 December 2026 and your discounted price stays locked — no future price hike for you. After the deadline, regular pricing applies — ₹30,000 one-time for Tier 01 and ₹50,000/month for Tier 02.
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Tier 02 billing: First month paid after live report delivery, Month 2+ start-of-month advance, zero lock-in, customizable scope.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => {
              const Icon = plan.icon;
              return (
                <article
                  key={plan.name}
                  className={`glass-card rounded-3xl p-6 ${plan.featured ? 'border-amber-300/40 shadow-[0_0_50px_rgba(245,158,11,.1)]' : ''}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <Icon className="text-amber-300 shrink-0" size={22} />
                        <h3 className="text-lg font-black text-white">{plan.name}</h3>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-400">{plan.description}</p>
                    </div>
                    {plan.featured && (
                      <span className="shrink-0 rounded-full bg-amber-300/15 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-amber-200">
                        Flagship
                      </span>
                    )}
                  </div>
                  <div className="mt-6 border-y border-white/8 py-5">
                    <p className="text-xs text-slate-500 line-through">Regular rate: {plan.regular}</p>
                    <p className="mt-1 text-xl font-black text-white">{plan.offer}</p>
                    <p className="mt-1 text-xs text-emerald-300">{plan.suffix}</p>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {plan.items.map(item => (
                      <li key={item} className="flex gap-3 text-sm text-slate-300">
                        <Check size={17} className="mt-0.5 shrink-0 text-emerald-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-center text-sm font-semibold text-amber-200">
            We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.
          </p>
        </section>

        <section className="container mx-auto max-w-6xl px-5 pb-12 md:px-8">
          <HowToSection howTo={AEO_HOWTO} />
        </section>

        <section className="container mx-auto max-w-6xl px-5 pb-16 md:px-8">
          <div className="rounded-2xl border border-amber-200/15 bg-amber-200/[.04] p-6">
            <p className="text-xs font-black uppercase tracking-[.25em] text-amber-200">Verification Standards &amp; Official Documentation</p>
            <h2 className="mt-3 text-2xl font-black text-white">Pay after verified technical pass. No hidden promises.</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-300">
              We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports aligned with public technical and truth-in-advertising standards.
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold">
              <a
                href="https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-300 underline hover:text-amber-200"
              >
                Google Rich Results &amp; Structured Data Docs <ExternalLink size={12} />
              </a>
              <a
                href="https://schema.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-300 underline hover:text-amber-200"
              >
                Schema.org Specification <ExternalLink size={12} />
              </a>
              <a
                href="https://llmstxt.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-300 underline hover:text-amber-200"
              >
                llmstxt.org AI Ingestion Standard <ExternalLink size={12} />
              </a>
              <a
                href="https://digital.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-300 underline hover:text-emerald-200"
              >
                Digital.gov Accessibility &amp; Content Standards <ExternalLink size={12} />
              </a>
              <a
                href="https://www.ftc.gov/business-guidance"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-300 underline hover:text-emerald-200"
              >
                FTC Truth-in-Advertising Guidance <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </section>

        <section className="border-y border-white/8 bg-slate-950/50">
          <div className="container mx-auto max-w-6xl px-5 py-16 md:px-8">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <p className="text-xs font-black uppercase tracking-[.25em] text-emerald-300">Controlled live benchmark</p>
                <h2 className="mt-3 text-3xl font-black">QuickKitAI Before vs After (27 Nov 2026)</h2>
                <p className="mt-4 leading-7 text-slate-400">
                  Our public domain was independently audited before and after technical AEO deployment: DeepSEOAnalysis rose 89→99, AI Visibility rose 73→94, WebCrawler Pro SEO rose 85→100, and GEO rose 15→70 with 14 sitemap URLs returning HTTP 200 OK.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  ['DeepSEOAnalysis', '89 → 99'],
                  ['AI Visibility', '73 → 94'],
                  ['WebCrawler SEO', '85 → 100'],
                  ['WebCrawler GEO', '15 → 70'],
                  ['Tier 01 Advance', '₹0'],
                  ['Sitemap Routes', '14 / 14 OK'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-white/8 bg-white/[.03] p-4">
                    <p className="text-slate-500">{label}</p>
                    <p className="mt-1 text-xl font-black text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto max-w-6xl px-5 pb-16 md:px-8">
          <FAQSection items={AEO_FAQS} heading="Frequently asked questions about AEO & pricing" />
        </section>

        <section className="container mx-auto max-w-6xl px-5 py-16 text-center md:px-8">
          <h2 className="text-3xl font-black md:text-5xl">Start with a measured baseline.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Tier 01 is ₹15,000 one-time, pay after live verified result (₹0 advance). Join by 15 December 2026 and your discounted price stays locked.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-amber-300 px-6 py-3 text-sm font-black text-slate-950 hover:bg-amber-200">
            Request an audit <ArrowRight size={16} />
          </Link>
        </section>
      </main>

      <PublicRouteFooter />
    </div>
  </>
);
