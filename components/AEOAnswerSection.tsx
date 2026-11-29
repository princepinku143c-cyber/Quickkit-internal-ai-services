import React from 'react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: 'What is AI visibility?',
    answer:
      'AI visibility measures how accurately ChatGPT, Perplexity, Gemini, Claude, and Google AI Overviews discover, parse, and cite your brand. QuickKitAI | Raja AI Systems builds connected JSON-LD @graph schemas, llms.txt manifests, and 40-to-60-word BLUF answers so crawlers extract verified facts without guessing across 14 canonical sitemap routes.',
  },
  {
    question: 'How does the AEO audit work?',
    answer:
      'Our AEO audit inspects four layers: crawler policy across GPTBot, OAI-SearchBot, ClaudeBot, and PerplexityBot; server TTFB against our 683ms benchmark; JSON-LD @graph entity validity; and extractive answer structure. Each run logs exact timestamps, observed prompt outputs, and HTTP status codes across every indexable route.',
  },
  {
    question: 'How much does Tier 01 cost?',
    answer:
      'Tier 01 costs ₹15,000 one-time instead of ₹30,000 with ₹0 advance under Pay-After-Live-Verified-Result terms, delivered in 7 business days with zero monthly maintenance. Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly at ₹25,000/month.',
  },
  {
    question: 'How do we verify results before billing?',
    answer:
      'We verify every Tier 01 deliverable live on your production domain before invoicing, confirming valid Google Rich Results schema, active /llms.txt and /llms-full.txt responses, and HTTP 200 route integrity. For Tier 02, month one is billed after live report delivery, with month two onwards billed in advance and zero lock-in.',
  },
  {
    question: 'Does QuickKitAI | Raja AI Systems guarantee rankings or revenue?',
    answer:
      'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports. Every engagement records exact audit scores, dates, AI engine observations, and technical validation outputs so your team evaluates progress from transparent, reproducible evidence.',
  },
];

const howToSteps = [
  {
    step: 'Step 01 · Baseline Audit',
    detail:
      'Probe TTFB latency (683ms internal benchmark vs 1,474ms-2,045ms unoptimized sites), robots.txt AI bots (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot), llms.txt availability, and existing schema blocks.',
  },
  {
    step: 'Step 02 · Schema & Entity Engineering',
    detail:
      'Deploy connected Organization, WebSite, WebPage, Article, BreadcrumbList, FAQPage, and HowTo JSON-LD @graph entities alongside /llms.txt and /llms-full.txt.',
  },
  {
    step: 'Step 03 · BLUF Content & Route Linking',
    detail:
      'Publish question-phrased headings with 40-60 word extractive BLUF answers, visible freshness timestamps, verified metrics, and internal links across all 14 XML sitemap routes.',
  },
  {
    step: 'Step 04 · Live Verification Before Billing',
    detail:
      'Verify live Google Rich Results pass, HTTP 200 route integrity, and before-and-after reports before releasing the Tier 01 ₹15,000 payment.',
  },
];

export const AEOAnswerSection: React.FC = () => (
  <section id="ai-visibility-explained" className="border-t border-white/10 bg-slate-950/70 px-5 py-20 md:px-8">
    <div className="mx-auto max-w-6xl">
      <div id="aeo-answer-intro" className="max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
          <span className="rounded-full border border-amber-300/25 bg-amber-400/10 px-3 py-1 font-bold uppercase tracking-[.18em] text-amber-300">
            Last updated: 29 November 2026
          </span>
          <span>
            By{' '}
            <Link to="/about" className="font-bold text-slate-200 underline decoration-amber-400/50 underline-offset-4 hover:text-amber-300">
              Prince (Raja), Founder &amp; Chief AI Systems Architect
            </Link>
          </span>
        </div>

        <p className="mt-6 text-xs font-black uppercase tracking-[.24em] text-amber-300">
          BLUF TL;DR · Clear answers, measured evidence
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-white md:text-5xl">
          How does QuickKitAI | Raja AI Systems engineer AEO, GEO &amp; AI Automation?
        </h2>
        <p className="mt-5 text-base leading-8 text-slate-300 md:text-lg">
          <strong>Bottom-Line-Up-Front (BLUF):</strong> QuickKitAI | Raja AI Systems deploys verified AEO/GEO technical
          architecture and a 5-agent managed WhatsApp AI workforce for Indian real estate teams, with healthcare clinic
          automation available as a secondary scoped service. On <code className="text-amber-200">quickkitai.com</code>,
          our live benchmark records a <strong>683ms TTFB</strong>, <strong>14 canonical sitemap URLs</strong> at{' '}
          <strong>100% HTTP 200 route integrity</strong>, a connected <strong>JSON-LD @graph</strong> schema and active{' '}
          <code className="text-amber-200">/llms.txt</code> ingestion—compared against unoptimized Indian client probes
          showing <strong>1,474ms to 2,045ms TTFB</strong> and <strong>404</strong> LLM manifest gaps.
        </p>
        <div className="mt-5 rounded-2xl border border-amber-300/25 bg-amber-400/[0.06] p-5 text-sm leading-7 text-slate-200">
          <p className="font-bold text-amber-200">
            50% off for a limited period — Tier 01 ₹15,000 instead of ₹30,000, Tier 02 ₹25,000/month instead of
            ₹50,000/month. Join by 15 December 2026 and your discounted price stays locked — no future price hike for
            you. After the deadline, regular pricing applies — ₹30,000 one-time for Tier 01 and ₹50,000/month for Tier
            02.
          </p>
          <p className="mt-2 text-slate-300">
            Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join
            Tier 02 directly. For Tier 02, the first month is paid after live report delivery, Month 2+ is billed at
            start-of-month advance, with zero lock-in and customizable scope.
          </p>
          <p className="mt-2 text-xs font-semibold text-emerald-300">
            We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with
            before-and-after reports.
          </p>
        </div>
      </div>

      <div className="mt-12 overflow-x-auto rounded-2xl border border-white/10 bg-white/[.03]">
        <table className="w-full min-w-[680px] text-left text-sm">
          <caption className="sr-only">QuickKitAI | Raja AI Systems service tiers, benchmarks and verification evidence</caption>
          <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-5 py-4">Track / Area</th>
              <th className="px-5 py-4">Verified Scope &amp; Numbers</th>
              <th className="px-5 py-4">Evidence Produced</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-slate-300">
            <tr>
              <th scope="row" className="px-5 py-4 font-bold text-white">AEO Tier 01 (₹15,000)</th>
              <td className="px-5 py-4">₹0 advance vs ₹30,000 anchor · 7 business days · JSON-LD @graph + llms.txt</td>
              <td className="px-5 py-4">Google Rich Results pass &amp; HTTP 200 crawler check</td>
            </tr>
            <tr>
              <th scope="row" className="px-5 py-4 font-bold text-white">AEO Tier 02 (₹25,000/mo)</th>
              <td className="px-5 py-4">Setup ₹20,000 waived for Tier 01 clients · Month 1 post-report · zero lock-in</td>
              <td className="px-5 py-4">Daily indexing sentinel log &amp; bi-weekly audit report</td>
            </tr>
            <tr>
              <th scope="row" className="px-5 py-4 font-bold text-white">Performance &amp; Route Integrity</th>
              <td className="px-5 py-4">683ms benchmark TTFB · 14 XML sitemap URLs · 4 AI bot policies</td>
              <td className="px-5 py-4">Before-and-after latency and route audit record</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/[.02] p-6">
        <h2 className="text-xl font-black text-white">4-Step AEO &amp; Schema Implementation Workflow</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-2">
          {howToSteps.map((item) => (
            <li key={item.step} className="rounded-xl border border-white/10 bg-black/30 p-4">
              <div className="text-xs font-black uppercase tracking-wider text-amber-300">{item.step}</div>
              <p className="mt-2 text-sm leading-6 text-slate-300">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>

      <div id="aeo-faq" className="mt-14 grid gap-5 md:grid-cols-2">
        {faqs.map((faq) => (
          <article key={faq.question} className="rounded-2xl border border-white/10 bg-white/[.03] p-6">
            <h3 className="text-lg font-bold text-white">{faq.question}</h3>
            <p className="mt-3 leading-7 text-slate-400">{faq.answer}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 border-t border-white/10 pt-6 text-sm leading-7 text-slate-400">
        <p className="font-bold text-slate-300">Methodology &amp; Authoritative Technical Standards</p>
        <p className="mt-2">
          Our public methodology aligns with{' '}
          <a className="text-amber-300 underline" href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noreferrer">
            Google’s helpful-content guidance
          </a>
          ,{' '}
          <a className="text-amber-300 underline" href="https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" target="_blank" rel="noreferrer">
            Google’s structured-data documentation
          </a>
          ,{' '}
          <a className="text-amber-300 underline" href="https://schema.org/" target="_blank" rel="noreferrer">
            Schema.org vocabulary standards
          </a>
          ,{' '}
          <a className="text-amber-300 underline" href="https://llmstxt.org/" target="_blank" rel="noreferrer">
            the llms.txt specification
          </a>
          ,{' '}
          <a className="text-amber-300 underline" href="https://www.w3.org/TR/html52/" target="_blank" rel="noreferrer">
            W3C HTML standards
          </a>
          ,{' '}
          <a className="text-amber-300 underline" href="https://digital.gov/" target="_blank" rel="noreferrer">
            Digital.gov digital experience standards
          </a>
          ,{' '}
          <a className="text-amber-300 underline" href="https://www.nist.gov/ai" target="_blank" rel="noreferrer">
            NIST trustworthy AI framework
          </a>
          ,{' '}
          <a className="text-amber-300 underline" href="https://www.ftc.gov/business-guidance" target="_blank" rel="noreferrer">
            FTC business claim verification guidance
          </a>{' '}
          and{' '}
          <a className="text-amber-300 underline" href="https://platform.openai.com/docs/gptbot" target="_blank" rel="noreferrer">
            OpenAI’s crawler guidance
          </a>
          . These references govern discoverability and structure; they do not establish a ranking or citation guarantee.
        </p>
      </div>
    </div>
  </section>
);
