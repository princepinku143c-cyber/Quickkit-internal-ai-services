import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const shell = await readFile(join(dist, 'index.html'), 'utf8');

const DATE_PUBLISHED = '2026-11-18T12:00:00+05:30';
const DATE_MODIFIED = '2026-11-29T09:00:00+05:30';

const WAIVER_RULE =
  'Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly.';
const PRICE_LOCK_RULE =
  '50% off for a limited period — Tier 01 ₹15,000 instead of ₹30,000, Tier 02 ₹25,000/month instead of ₹50,000/month. Join by 15 December 2026 and your discounted price stays locked — no future price hike for you. After the deadline, regular pricing applies — ₹30,000 one-time for Tier 01 and ₹50,000/month for Tier 02.';
const TIER2_BILLING_RULE =
  'First month is paid after live report delivery; Month 2+ is paid in advance at the start of the month, with zero lock-in and customizable scope.';
const WORK_GUARANTEE_RULE =
  'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.';

const ALL_SITEMAP_LINKS = [
  ['/', 'Home'],
  ['/ai-visibility', 'AI Visibility & AEO'],
  ['/proof-of-value', 'Proof of Value'],
  ['/live-demo', 'Live Demo'],
  ['/services/real-estate', 'Real Estate AI'],
  ['/services/healthcare', 'Healthcare AI'],
  ['/guides/real-estate-ai-lead-qualification', 'Lead Qualification Guide'],
  ['/real-estate-ai-questions', 'Real Estate AI FAQ'],
  ['/blog', 'Knowledge Hub'],
  ['/seo-audit', 'SEO & AI Readiness Audit'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms of Service'],
];

function buildExternalReferencesHtml(isHealthcare = false) {
  const healthLinks = isHealthcare
    ? ` <a href="https://www.who.int/" rel="noopener noreferrer">World Health Organization (WHO) Digital Health Standards</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/" rel="noopener noreferrer">PubMed / NCBI Biomedical Literature Index</a>,`
    : '';
  return `
<section aria-label="Technical standards and external references">
  <h2>Which Public Standards Govern QuickKitAI Audits?</h2>
  <p>Every QuickKitAI and Raja AI Systems technical audit validates crawler access, accessibility, structured JSON-LD graphs, and claim transparency against authoritative public references:${healthLinks} <a href="https://digital.gov/" rel="noopener noreferrer">U.S. Digital.gov Experience Standards</a>, <a href="https://www.nist.gov/ai" rel="noopener noreferrer">NIST AI Risk Management Framework</a>, <a href="https://www.ftc.gov/business-guidance" rel="noopener noreferrer">FTC Truth-in-Claims Business Guidance</a>, <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" rel="noopener noreferrer">Google Helpful Content Documentation</a>, <a href="https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" rel="noopener noreferrer">Google Structured Data Guidelines</a>, <a href="https://schema.org/" rel="noopener noreferrer">Schema.org Vocabulary</a>, and the <a href="https://llmstxt.org/" rel="noopener noreferrer">llms.txt Specification</a>.</p>
</section>`;
}

const pages = [
  {
    path: 'ai-visibility',
    sectionName: 'Services',
    sectionUrl: 'https://quickkitai.com/services/real-estate',
    title: 'AI Visibility & AEO Services India | QuickKitAI',
    description:
      'Evidence-first AEO & AI visibility for ChatGPT, Perplexity & Google. Tier 01 ₹15,000 pay-after-result; Tier 02 ₹25,000/mo before 15 December 2026.',
    keywords:
      'AEO services India, AI visibility audit, generative engine optimization, ChatGPT visibility, Perplexity citations, QuickKitAI',
    heading: 'AI Visibility and AEO Services',
    tldr: 'QuickKitAI delivers evidence-first Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) with transparent pricing: Tier 01: ₹15,000 one-time, pay after live verified result (₹0 advance). Tier 02: ₹25,000/month + ₹20,000 setup. Join by 15 December 2026 to lock 50% introductory pricing without unverified ranking guarantees.',
    summary:
      'Raja AI Systems (QuickKitAI) measures how businesses are parsed across ChatGPT, Perplexity, Claude, Gemini and Google Search, then ships verified schema, llms.txt, and content fixes. Tier 01: ₹15,000 one-time, pay after live verified result (₹0 advance). Tier 02: ₹25,000/month + ₹20,000 setup.',
    links: [
      ['/proof-of-value', 'Inspect live Audit Scoreboard & Proof of Value'],
      ['/seo-audit', 'Review the SEO and AI-search readiness audit'],
      ['/contact', 'Book an AEO audit or pilot before 15 December 2026'],
    ],
    howTo: {
      name: 'How to Implement Verified AEO & AI Visibility on Your Domain',
      description:
        'A 5-step engineering workflow from baseline crawler diagnostic to live Google Rich Results verification before Tier 01 billing.',
      steps: [
        {
          name: 'Baseline Crawl & Scoreboard Audit',
          text: 'Measure current TTFB (comparing against our 683ms benchmark), robots.txt AI crawler rules, JSON-LD @graph completeness, and missing /llms.txt endpoints.',
        },
        {
          name: 'Prerender & Single-H1 Architecture Fix',
          text: 'Generate static route HTML with strictly 1 H1 heading, 30-60 character titles, 70-160 character descriptions, and >=350 words per URL across all sitemap routes.',
        },
        {
          name: '5-Entity JSON-LD @graph & FAQPage Deployment',
          text: 'Publish connected Organization, WebSite, WebPage, Article, BreadcrumbList, FAQPage, and HowTo schemas with Person author Prince (Raja) and 2026-11-29 timestamps.',
        },
        {
          name: 'Machine-Readable llms.txt & Email Protection',
          text: 'Deploy UTF-8 /llms.txt and /llms-full.txt manifests alongside Cloudflare email_off guards so bots read clean pricing and contact details.',
        },
        {
          name: 'Live Verification & Before-and-After Report',
          text: 'Re-run third-party validators (DeepSEOAnalysis, WebCrawler Pro, Rich Results Test) to deliver before-and-after proof before Tier 01 invoice release.',
        },
      ],
    },
    faqs: [
      {
        q: 'What is the difference between AEO Tier 01 and Tier 02 pricing?',
        a: 'Tier 01: ₹15,000 one-time, pay after live verified result (₹0 advance), delivered in 7 business days with ₹0 monthly fees. Tier 02: ₹25,000/month + ₹20,000 setup. Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly.',
      },
      {
        q: 'How does the 15 December 2026 price-lock deadline work?',
        a: '50% off for a limited period — Tier 01 ₹15,000 instead of ₹30,000, Tier 02 ₹25,000/month instead of ₹50,000/month. Join by 15 December 2026 and your discounted price stays locked — no future price hike for you. After the deadline, regular pricing applies — ₹30,000 one-time for Tier 01 and ₹50,000/month for Tier 02.',
      },
      {
        q: 'How is Tier 02 monthly billing structured?',
        a: 'First month is paid after live report delivery; Month 2+ is paid in advance at the start of the month, with zero lock-in and customizable scope. You can review bi-weekly prompt logs and adjust coverage or pause with 7 days written notice.',
      },
      {
        q: 'Do you guarantee #1 Google rankings or ChatGPT citations?',
        a: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports. Every technical fix is proven in public validators including DeepSEOAnalysis, WebCrawler Pro, and Google Rich Results.',
      },
    ],
    bodyHtml: `
<section>
  <h2>What Are the AEO Service Plans, Waiver Rules &amp; 15 December 2026 Price Lock?</h2>
  <p>QuickKitAI keeps commercial terms completely transparent with zero upfront risk on technical foundation builds:</p>
  <ul>
    <li><strong>Tier 01 — Technical AEO Foundation:</strong> Tier 01: ₹15,000 one-time, pay after live verified result (₹0 advance), delivered within 7 business days with ₹0 recurring maintenance.</li>
    <li><strong>Tier 02 — Autonomous AI Search Growth &amp; Sentinel:</strong> Tier 02: ₹25,000/month + ₹20,000 setup. ${WAIVER_RULE} ${TIER2_BILLING_RULE}</li>
    <li><strong>Price-Lock Deadline (15 December 2026):</strong> ${PRICE_LOCK_RULE}</li>
    <li><strong>Honest Verification Guarantee:</strong> ${WORK_GUARANTEE_RULE}</li>
  </ul>
</section>
<section>
  <h2>How Does the Tri-Engine Strategy (SEO + AEO + GEO) Work?</h2>
  <p>Search visibility across Google, Perplexity, ChatGPT, Claude, and Gemini requires 3 coordinated layers built on our 683ms benchmark TTFB and unified JSON-LD <code>@graph</code>:</p>
  <ul>
    <li><strong>Layer 1 — Foundational SEO:</strong> Guarantees 100% HTTP 200 indexability across all 14 sitemap URLs, strict single-<code>&lt;h1&gt;</code> document outlines, and true HTTP 404 responses on invalid URLs.</li>
    <li><strong>Layer 2 — Answer Engine Optimization (AEO):</strong> Structures question-phrased headings with concise 40–60 word extractive answers, <code>FAQPage</code> markup, and <code>HowTo</code> steps so answer engines extract exact facts cleanly.</li>
    <li><strong>Layer 3 — Generative Engine Optimization (GEO):</strong> Grounds brand entities with verifiable numbers (683ms benchmark TTFB, 14 sitemap URLs, target: 8–10 site visits per month, measured in pilot) and authoritative <code>.gov</code> / Schema.org citations.</li>
  </ul>
</section>`,
  },
  {
    path: 'proof-of-value',
    sectionName: 'AEO & Proof',
    sectionUrl: 'https://quickkitai.com/ai-visibility',
    title: 'Proof of Value: AI Automation & AEO | QuickKitAI',
    description:
      'Verified 27 Nov 2026 Audit Scoreboard (DeepSEOAnalysis 89→99, AEO Toolkit 88→97, WebCrawler Pro GEO 15→70) plus 683ms TTFB and pilot metrics.',
    keywords:
      'AI automation proof of value, QuickKitAI AEO audit scoreboard, 683ms TTFB benchmark, DeepSEOAnalysis 99, WebCrawler Pro',
    heading: 'Proof of Value for AI Automation and AI Visibility',
    tldr: 'QuickKitAI publishes independent third-party before-and-after scores from 27 November 2026: DeepSEOAnalysis rose from 89 to 99 (AI Visibility 73 to 94), AEO Toolkit rose from 88 Grade B to 97 Grade A, and WebCrawler Pro GEO jumped from 15 to 70 (SEO 85 to 100). Operational client ROI remains pilot-measured.',
    summary:
      'Raja AI Systems separates verified technical evidence from commercial claims. Inspect our 27 November 2026 Before-and-After Audit Scoreboard, 683ms TTFB telemetry, and controlled pilot targets without ranking or lead guarantees.',
    links: [
      ['/ai-visibility', 'Review AEO Tier 01 and Tier 02 plans'],
      ['/live-demo', 'Inspect the controlled workflow demo'],
      ['/contact', 'Scope a pilot before 15 December 2026'],
    ],
    howTo: {
      name: 'How to Verify QuickKitAI Audit Scores Independently',
      description:
        'A 4-step verification process for prospects checking our 27 November 2026 before-and-after audit reports and live endpoints.',
      steps: [
        {
          name: 'Inspect DeepSEOAnalysis Before & After Links',
          text: 'Compare the baseline 89/100 (AI Vis 73) report TcUilfilR5lb against the post-fix 99/100 (AI Vis 94) report xkKxi_u03qpV.',
        },
        {
          name: 'Check WebCrawler Pro Site-Wide Telemetry',
          text: 'Compare baseline be9fdf2d-20261127-122704 (SEO 85, GEO 15) against post-fix f0463973-20261127-134152 (SEO 100, GEO 70) or re-run live.',
        },
        {
          name: 'Re-Run AEO Toolkit Live',
          text: 'Since AEO Toolkit generates a local PDF without a shareable URL (88 Grade B before, 97 Grade A after), run https://lucas.advancelabs.dev/tools/audit directly against quickkitai.com.',
        },
        {
          name: 'Verify Pilot Boundaries Separately',
          text: 'Distinguish live technical scores from client workflow metrics such as target: 8–10 site visits per month, measured in pilot over a 30-day window.',
        },
      ],
    },
    faqs: [
      {
        q: 'How much did QuickKitAI improve in the 27 November 2026 before-and-after audits?',
        a: 'Across 3 independent tools run on 27 November 2026, DeepSEOAnalysis improved from 89 to 99 (AI Visibility 73 to 94), AEO Toolkit improved from 88 Grade B to 97 Grade A, and WebCrawler Pro improved SEO from 85 to 100 and GEO from 15 to 70.',
      },
      {
        q: 'Why does AEO Toolkit show "Re-run required" in the scoreboard?',
        a: 'AEO Toolkit (lucas.advancelabs.dev/tools/audit) exports a downloadable PDF report rather than a permanent shareable permalink. Rather than inventing a fake URL, we link directly to the live tool so any visitor can re-run quickkitai.com in seconds.',
      },
      {
        q: 'What does QuickKitAI measure during a real-estate pilot?',
        a: 'Controlled pilots track median WhatsApp response latency, 4-stage qualification completion, confirmed walkthroughs (target: 8–10 site visits per month, measured in pilot across 60–80 inbound leads), and T-2h Google Maps pin show-up ratios against a recorded baseline.',
      },
      {
        q: 'Do technical scores guarantee revenue or first-page rankings?',
        a: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports. Technical readiness maximizes crawler comprehension while business outcomes depend on market demand and offer fit.',
      },
    ],
    bodyHtml: `
  <section>
  <h2>Verified Audit Scoreboard (27 Nov Baseline &amp; 29 Nov 2026 Boost Round 2)</h2>
  <p>Every score below comes from real third-party diagnostic runs executed on 27 November 2026 and Boost Round 2 on 29 November 2026 against <code>https://quickkitai.com</code>, with live public scan links or direct re-run tool URLs:</p>
  <table>
    <caption>Audit Scoreboard comparing 27 Nov 2026 Before/After and 29 Nov 2026 Boost Round 2 runs</caption>
    <thead>
      <tr><th>Tool</th><th>Score</th><th>Date</th><th>Report</th><th>Status</th></tr>
    </thead>
    <tbody>
      <tr><th>DeepSEOAnalysis (Before)</th><td>89 / 100 (AI Vis 73 / 100)</td><td>27 Nov 2026</td><td><a href="https://deepseoanalysis.com/report/TcUilfilR5lb" rel="noopener noreferrer">TcUilfilR5lb</a></td><td>Baseline Recorded</td></tr>
      <tr><th>DeepSEOAnalysis (After R1)</th><td>99 / 100 (AI Vis 94 / 100)</td><td>27 Nov 2026</td><td><a href="https://deepseoanalysis.com/report/xkKxi_u03qpV" rel="noopener noreferrer">xkKxi_u03qpV</a></td><td>Round 1 Verified (+10 SEO / +21 AI Vis)</td></tr>
      <tr><th>DeepSEOAnalysis (Round 2)</th><td>100 / 100 (AI Vis 99 / 100)</td><td>29 Nov 2026</td><td><a href="https://deepseoanalysis.com/report/9NRBC9Otde5q" rel="noopener noreferrer">9NRBC9Otde5q</a></td><td>Boost Round 2 Verified · <a href="https://deepseoanalysis.com/" rel="noopener noreferrer">Re-run</a></td></tr>
      <tr><th>AEO Toolkit (Before)</th><td>88 / 100 (Grade B)</td><td>27 Nov 2026</td><td>PDF report — Re-run required (no shareable URL)</td><td>Baseline PDF · <a href="https://lucas.advancelabs.dev/tools/audit" rel="noopener noreferrer">Re-run tool</a></td></tr>
      <tr><th>AEO Toolkit (After R1)</th><td>97 / 100 (Grade A)</td><td>27 Nov 2026</td><td>PDF report — Re-run required (no shareable URL)</td><td>Round 1 Grade A · <a href="https://lucas.advancelabs.dev/tools/audit" rel="noopener noreferrer">Re-run tool</a></td></tr>
      <tr><th>AEO Toolkit (Round 2)</th><td>100 / 100 (Grade A · 44/44 passed, 20 pages)</td><td>29 Nov 2026</td><td>PDF report — Re-run required (no shareable URL)</td><td>Boost Round 2 100/100 · <a href="https://lucas.advancelabs.dev/tools/audit" rel="noopener noreferrer">Re-run tool</a></td></tr>
      <tr><th>WebCrawler Pro (Before)</th><td>SEO 85, AEO 100/56 site-wide, GEO 15</td><td>27 Nov 2026</td><td><a href="https://webcrawler.pro/app/?scan=be9fdf2d-20261127-122704" rel="noopener noreferrer">be9fdf2d-20261127-122704</a></td><td>Baseline Recorded</td></tr>
      <tr><th>WebCrawler Pro (After R1)</th><td>SEO 100, AEO 100/56 site-wide, GEO 70</td><td>27 Nov 2026</td><td><a href="https://webcrawler.pro/app/?scan=f0463973-20261127-134152" rel="noopener noreferrer">f0463973-20261127-134152</a></td><td>Round 1 Verified (+15 SEO / +55 GEO)</td></tr>
      <tr><th>WebCrawler Pro (Round 2)</th><td>Site-wide SEO 100, AEO 98, GEO 86 (Homepage 100/100/85, 14 pages)</td><td>29 Nov 2026</td><td><a href="https://webcrawler.pro/app/?scan=fa5fe373-20261129-033339" rel="noopener noreferrer">fa5fe373-20261129-033339</a></td><td>Boost Round 2 Verified · <a href="https://webcrawler.pro/" rel="noopener noreferrer">Re-run</a></td></tr>
    </tbody>
  </table>
</section>
<section>
  <h2>How Does QuickKitAI Separate Technical Proof from Client Pilot Outcomes?</h2>
  <p>We apply strict evidence boundaries: infrastructure telemetry (683ms TTFB, 14/14 HTTP 200 sitemap routes, 5-entity JSON-LD <code>@graph</code>, and <code>/llms.txt</code> availability) is proven live today, whereas client ROI metrics (such as target: 8–10 site visits per month, measured in pilot) are evaluated over 30-day controlled production pilots. ${WORK_GUARANTEE_RULE}</p>
</section>`,
  },
  {
    path: 'live-demo',
    sectionName: 'Proof of Value',
    sectionUrl: 'https://quickkitai.com/proof-of-value',
    title: 'Live AI Workflow Demonstration | QuickKitAI',
    description:
      'Controlled technical demonstration of real-estate lead qualification, WhatsApp follow-up, and CRM handoff workflows with transparent acceptance tests.',
    keywords:
      'live AI workflow demo, real estate AI demonstration, WhatsApp lead qualification demo, QuickKitAI',
    heading: 'Live AI Workflow Demonstration',
    tldr: 'This controlled demonstration documents the exact 5-step intake, qualification, IST weekend slot calculation, reminder arming, and CRM-handoff pipeline tested before any client pilot goes live. It proves deterministic engineering behavior without claiming simulated outputs represent client sales.',
    summary:
      'A transparent technical walkthrough of how QuickKitAI executes property enquiry normalization, conversational qualification, weekend slot calculation, and advisor CRM handoff during pre-deployment acceptance testing.',
    links: [
      ['/proof-of-value', 'Review the 27 Nov 2026 Audit Scoreboard'],
      ['/guides/real-estate-ai-lead-qualification', 'Read the 4-stage qualification guide'],
      ['/contact', 'Request a live guided walkthrough'],
    ],
    howTo: {
      name: 'How the Controlled AI Lead Workflow Acceptance Test Runs',
      description:
        'Five deterministic acceptance checkpoints executed on staging before activating production WhatsApp or CRM webhooks.',
      steps: [
        {
          name: 'Webhook Intake & Input Sanitization',
          text: 'Validate incoming form or Meta Lead Ad JSON, normalize +91 Indian mobile numbers, and strip unsafe script payloads in under 150ms.',
        },
        {
          name: '4-Stage Qualification State Machine',
          text: 'Record project interest, budget bracket, unit configuration, and timeline in SQLite WAL storage without repeating answered prompts.',
        },
        {
          name: 'IST Weekend Slot Calculation',
          text: 'Compute Asia/Kolkata (UTC+05:30) availability and offer 2 concrete upcoming weekend walkthrough windows (Saturday 11:00 AM or Sunday 3:00 PM).',
        },
        {
          name: 'T-24h & T-2h Reminder Arming',
          text: 'Schedule two automated confirmation triggers: a 24-hour gate-pass check and a 2-hour pre-visit Google Maps pin dispatch.',
        },
        {
          name: 'Advisor Escalation & CRM Sync',
          text: 'Deliver structured lead notes to the client CRM and route urgent buyer requests or 1-3 star feedback within 15 minutes.',
        },
      ],
    },
    faqs: [
      {
        q: 'What does the QuickKitAI live workflow demonstration prove?',
        a: 'The controlled demo proves deterministic webhook sanitization, +91 number normalization, 4-stage state tracking, IST calendar slot generation, and CRM payload logging. It verifies technical system behavior prior to production launch rather than claiming simulated bookings are real client revenue.',
      },
      {
        q: 'How fast does the demo intake pipeline process an incoming enquiry?',
        a: 'Sanitization and persistence run in under 150ms on our server layer, pairing with sub-700ms web edge latency (683ms TTFB) and automated WhatsApp follow-up triggers engineered for sub-12-second webhook acknowledgement during active hours.',
      },
      {
        q: 'Can we test our own real-estate project scripts during a walkthrough?',
        a: 'Yes. During a scheduled scoping call via <!--email_off-->admin@quickkitai.com<!--/email_off-->, we load your project name, ticket size brackets, and Google Maps coordinates into a sandbox test run so your sales team can inspect exact Hinglish text and CRM formatting.',
      },
      {
        q: 'What are the pricing terms after reviewing the live workflow demo?',
        a: 'For AEO search visibility alone, Tier 01 is ₹15,000 one-time (pay after live verified result, ₹0 advance) and Tier 02 is ₹25,000/month + ₹20,000 setup (waived for Tier 01 clients) until 15 December 2026. The 5-agent real-estate pilot is ₹35,000 setup + ₹1,20,000/month.',
      },
    ],
    bodyHtml: `
<section>
  <h2>How Does the 5-Checkpoint Staging Acceptance Test Work?</h2>
  <p>Every QuickKitAI managed workflow passes 5 verifiable staging checks before connecting live ad traffic, operating alongside our 683ms web benchmark:</p>
  <p>The pipeline verifies webhook sanitization (&lt;150ms), SQLite WAL state persistence across 4 buyer attributes, IST (UTC+05:30) 2-slot weekend scheduling, T-24h/T-2h Google Maps pin dispatch, and 15-minute leadership escalation routing.</p>
</section>
<section>
  <h2>What Are the Scope Boundaries of a Controlled Demo?</h2>
  <p>A staging demonstration verifies routing, latency, and CRM accuracy. Production conversion metrics—such as our target: 8–10 site visits per month, measured in pilot across 60–80 inbound enquiries—depend on ad creative, inventory pricing, and sales follow-through. ${WORK_GUARANTEE_RULE}</p>
</section>`,
  },
  {
    path: 'services/real-estate',
    sectionName: 'Services',
    sectionUrl: 'https://quickkitai.com/ai-visibility',
    title: 'Real Estate AI Automation in India | QuickKitAI',
    description:
      'Managed 5-agent AI workforce for Indian real estate teams: WhatsApp lead qualification, follow-up, site-visit scheduling, and CRM handoff workflows.',
    keywords:
      'real estate AI automation India, property lead qualification, WhatsApp follow-up, site visit coordination, real estate CRM workflows',
    heading: 'AI Automation for Real Estate Teams in India',
    tldr: 'Raja AI Systems deploys a 5-agent managed AI workflow for Indian real estate builders and channel partners at ₹35,000 setup + ₹1,20,000/month, engineered for 24/7 WhatsApp intake, T-24h/T-2h reminders, and a target: 8–10 site visits per month, measured in pilot across 60–80 inbound enquiries.',
    summary:
      'Managed AI-assisted workflows for property enquiry intake, lead qualification, Hinglish follow-up, site-visit coordination, and CRM handoff. Channels, integrations, and operational targets are scoped and tested per deployment.',
    links: [
      ['/guides/real-estate-ai-lead-qualification', 'Read the 4-stage qualification guide'],
      ['/real-estate-ai-questions', 'Browse real-estate AI FAQ'],
      ['/contact', 'Discuss a real-estate pilot'],
    ],
    howTo: {
      name: 'How the 5-Agent Real Estate AI Workforce Operates End-to-End',
      description:
        'Step-by-step operational sequence from 24/7 WhatsApp lead greeting to verified physical walkthrough and Google Review routing.',
      steps: [
        {
          name: 'Agent 1 — Inbound Closer (24/7 Intake)',
          text: 'Greets portal and Meta ad buyers in Hindi/Hinglish text and audio, captures budget and unit preference across 4 stages, and proposes 2 weekend walkthrough slots.',
        },
        {
          name: 'Agent 2 — Market & Broker Prospector',
          text: 'Compiles verified channel-partner updates and micro-market inventory context across NCR, Mumbai, and Bengaluru luxury corridors.',
        },
        {
          name: 'Agent 3 — CRM Sentinel & No-Show Guard',
          text: 'Sends automated T-24h confirmation passes and T-2h Google Maps location pins with advisor contact details before scheduled visits.',
        },
        {
          name: 'Agent 4 — Dormant Lead Re-Engager',
          text: 'Checks CRM records untouched for 14+ days and sends personalized 9-word check-in messages capped strictly at 20 messages per hour.',
        },
        {
          name: 'Agent 5 — Post-Visit Reputation Sentinel',
          text: 'Requests feedback 2 hours post-visit, directing 4-5 star reviews to Google while escalating 1-3 star issues privately within 15 minutes.',
        },
      ],
    },
    faqs: [
      {
        q: 'How much does the 5-Agent Real Estate AI Workforce cost?',
        a: 'The managed 5-agent real-estate deployment is ₹35,000 one-time setup plus ₹1,20,000/month retainer (50% pilot rate vs ₹70,000 setup and ₹2,40,000/month standard). For AEO search visibility alone, Tier 01 is ₹15,000 one-time and Tier 02 is ₹25,000/month + ₹20,000 setup until 15 December 2026.',
      },
      {
        q: 'Do you guarantee 8 to 10 site visits in Month 1?',
        a: 'We operate with a clear pilot benchmark—target: 8–10 site visits per month, measured in pilot across 60–80 qualified inbound enquiries—rather than blanket promises. We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.',
      },
      {
        q: 'What happens to leads arriving between 9:00 PM and 9:00 AM?',
        a: 'Manual sales desks typically queue overnight leads for 1 to 4 hours until morning. Our inbound workflow operates 24/7 on isolated Linux infrastructure, acknowledging enquiries immediately in courteous Hinglish and offering upcoming weekend slots while buyer intent is active.',
      },
      {
        q: 'Can real-estate teams also add Tier 01 or Tier 02 AEO visibility?',
        a: 'Yes. Many builders combine the 5-agent workflow with AEO Tier 01 (₹15,000 one-time, pay after live verified result) so ChatGPT and Perplexity read clean project facts, and Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly.',
      },
    ],
    bodyHtml: `
<section>
  <h2>How Does the 5-Agent Model Compare to Manual Desks &amp; Generic Chatbots?</h2>
  <table>
    <caption>Operational comparison across real estate lead-handling models in India</caption>
    <thead>
      <tr><th>Operating Dimension</th><th>Manual Sales Desk</th><th>Generic SaaS Bot</th><th>Raja AI Systems (5-Agent Workforce)</th></tr>
    </thead>
    <tbody>
      <tr><th>Initial Enquiry Handling</th><td>1 to 4 hours average delay</td><td>Static menu buttons</td><td>Automated 24/7 Hinglish text + voice intake</td></tr>
      <tr><th>After-Hours Coverage (9 PM–9 AM)</th><td>Queued until next morning</td><td>Offline capture form</td><td>Continuous live qualification 24/7</td></tr>
      <tr><th>Pre-Visit Confirmation</th><td>Ad-hoc manual calling</td><td>Not included</td><td>Automated T-24h pass + T-2h Google Maps pin</td></tr>
      <tr><th>Pilot Target &amp; Pricing</th><td>₹4,00,000–₹6,00,000/mo payroll</td><td>₹10,000/mo self-managed</td><td>₹35,000 setup + ₹1,20,000/mo (target: 8–10 site visits per month, measured in pilot)</td></tr>
    </tbody>
  </table>
</section>
<section>
  <h2>What Pricing &amp; AEO Options Apply Before 15 December 2026?</h2>
  <p>${PRICE_LOCK_RULE} ${WAIVER_RULE} ${WORK_GUARANTEE_RULE}</p>
</section>`,
  },
  {
    path: 'services/healthcare',
    sectionName: 'Services',
    sectionUrl: 'https://quickkitai.com/services/real-estate',
    title: 'Healthcare Clinic AI Automation India | QuickKitAI',
    description:
      'Project-scoped AI workflow automation for Indian healthcare clinics covering patient enquiries, intake forms, and appointment coordination.',
    keywords:
      'healthcare AI automation India, clinic enquiry intake, appointment coordination, dental clinic AI workflow',
    heading: 'AI Agents for Healthcare Clinics in India',
    tldr: 'QuickKitAI provides secondary, strictly non-clinical administrative automation for Indian dental and specialty clinics—handling enquiry intake, T-24h/T-2h appointment reminders, and AEO search visibility (Tier 01 ₹15,000 one-time or Tier 02 ₹25,000/month + ₹20,000 setup before 15 December 2026).',
    summary:
      'Project-scoped administrative workflows for patient enquiry intake, appointment scheduling, pre-visit reminders, and clinic AEO visibility. All clinical decisions remain strictly with licensed healthcare practitioners.',
    links: [
      ['/services/real-estate', 'View primary real-estate workflows'],
      ['/ai-visibility', 'Review clinic AEO & FAQPage plans'],
      ['/contact', 'Discuss clinic workflow scope'],
    ],
    howTo: {
      name: 'How Clinics Deploy Non-Clinical Intake & AEO Visibility',
      description:
        'A 4-step workflow for dental and specialty clinics to automate appointment reminders and structure treatment FAQs without clinical overreach.',
      steps: [
        {
          name: 'Scope Administrative Boundaries',
          text: 'Define strictly non-clinical intake fields (branch preference, consultation slot, doctor availability) and 30-to-90-day data retention rules.',
        },
        {
          name: 'Deploy Treatment FAQPage & Clinic Schema',
          text: 'Publish accurate clinic hours, branch coordinates, and treatment FAQPages verified against Schema.org and WHO/PubMed health communication transparency.',
        },
        {
          name: 'Connect WhatsApp Appointment Reminders',
          text: 'Arm T-24h confirmation prompts and T-2h Google Maps clinic pins across 2 to 6 daily doctor calendars to reduce empty chair slots.',
        },
        {
          name: 'Verify Live Output Before Billing',
          text: 'Inspect Google Rich Results, 683ms-class static HTML delivery, and staging booking logs before releasing Tier 01 payment.',
        },
      ],
    },
    faqs: [
      {
        q: 'Does QuickKitAI provide medical advice or clinical triage to patients?',
        a: 'No. Every clinic workflow is strictly non-clinical and administrative—capturing branch preference, preferred consultation time, and general service category only. All medical evaluation, diagnosis, and treatment planning remain 100% with licensed doctors and qualified clinical staff.',
      },
      {
        q: 'How can a dental or specialty clinic use AEO Tier 01 and Tier 02?',
        a: 'Tier 01 (₹15,000 one-time, ₹0 advance, pay after live verified result) fixes clinic FAQPage schema, llms.txt, and single-H1 HTML so AI engines cite accurate treatments and locations. Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly.',
      },
      {
        q: 'How are patient enquiry records protected and retained?',
        a: 'Data flows, WhatsApp Business API permissions, and retention windows (typically 30 to 90 days for enquiry metadata) are documented in writing before deployment. Public pages wrap support contacts like <!--email_off-->admin@quickkitai.com<!--/email_off--> cleanly and never expose patient data.',
      },
      {
        q: 'What is the deadline for 50% off clinic AEO pricing?',
        a: '50% off for a limited period — Tier 01 ₹15,000 instead of ₹30,000, Tier 02 ₹25,000/month instead of ₹50,000/month. Join by 15 December 2026 and your discounted price stays locked — no future price hike for you. After the deadline, regular pricing applies — ₹30,000 one-time for Tier 01 and ₹50,000/month for Tier 02.',
      },
    ],
    bodyHtml: `
<section>
  <h2>What Non-Clinical Workflows Do Indian Clinics Automate?</h2>
  <p>Multi-location dental studios and specialty clinics frequently miss 30% to 40% of inbound consultation messages when front desks are busy with check-ins, and often suffer 404 <code>/llms.txt</code> or missing <code>FAQPage</code> markup. QuickKitAI addresses 3 administrative gaps:</p>
  <ul>
    <li><strong>Enquiry Capture &amp; Branch Routing:</strong> Logs patient name, preferred branch, and consultation category cleanly in under 150ms without issuing clinical opinions.</li>
    <li><strong>T-24h &amp; T-2h Chair Confirmation:</strong> Sends automated pre-visit confirmations and clickable Google Maps directions across 2 to 6 daily practitioner schedules.</li>
    <li><strong>Evidence-Grounded Health Visibility:</strong> Structures treatment FAQs alongside authoritative references such as WHO digital health guidance and PubMed biomedical indexes, without fabricating ratings or promising patient volume. ${WORK_GUARANTEE_RULE}</li>
  </ul>
</section>`,
  },
  {
    path: 'guides/real-estate-ai-lead-qualification',
    sectionName: 'Knowledge Hub',
    sectionUrl: 'https://quickkitai.com/blog',
    title: 'Real Estate AI Lead Qualification Guide | QuickKitAI',
    description:
      'Practical 4-stage guide to AI property lead qualification, WhatsApp follow-up, CRM handoff, and site-visit booking for Indian builders and brokers.',
    keywords:
      'real estate lead qualification, property enquiries, WhatsApp follow-up, CRM handoff, site visit booking India',
    heading: 'AI Lead Qualification for Real Estate in India',
    tldr: 'Replacing static 7-field web forms with a 4-stage conversational WhatsApp flow reduces buyer drop-off, normalizes +91 enquiry records, proposes 2 concrete weekend slots in IST, and arms T-24h/T-2h reminders toward a target: 8–10 site visits per month, measured in pilot.',
    summary:
      'A practical engineering guide covering minimum viable qualification fields, conversational Hinglish follow-up, dynamic IST slot calculation, CRM handoff, and baseline measurement.',
    links: [
      ['/services/real-estate', 'Explore the 5-agent real-estate service'],
      ['/real-estate-ai-questions', 'Read related real-estate FAQs'],
      ['/contact', 'Discuss a pilot'],
    ],
    howTo: {
      name: 'How to Implement 4-Stage AI Property Lead Qualification',
      description:
        'Step-by-step architecture for converting Meta and portal real-estate leads into confirmed physical site visits.',
      steps: [
        {
          name: 'Stage 1 — Normalize & Acknowledge Enquiry',
          text: 'Parse the +91 phone number, strip unsafe characters, record ad campaign metadata, and greet the buyer referencing the specific project or sector.',
        },
        {
          name: 'Stage 2 — Qualify Intent & Budget Band',
          text: 'Ask 2 concise conversational questions covering end-use versus investment intent and budget bracket (for example ₹3 Cr-₹5 Cr or ₹5 Cr+).',
        },
        {
          name: 'Stage 3 — Offer 2 Concrete IST Weekend Slots',
          text: 'Evaluate Asia/Kolkata server time and present two exact walkthrough windows (Saturday 11:00 AM or Sunday 3:00 PM) for one-tap confirmation.',
        },
        {
          name: 'Stage 4 — Sync CRM & Arm T-24h/T-2h Reminders',
          text: 'Persist structured notes in SQLite WAL / CRM, assign the senior advisor, and schedule T-24h confirmation plus T-2h Google Maps pin dispatch.',
        },
      ],
    },
    faqs: [
      {
        q: 'Why do 7-field static real-estate forms lose up to 70% of buyers?',
        a: 'High-ticket Indian property buyers browsing on mobile rarely complete long dropdown forms demanding budget, move-in timeline, and call slots upfront. A 4-stage conversational WhatsApp flow captures one detail per natural turn, keeping friction low while syncing complete structured fields to your CRM.',
      },
      {
        q: 'How many leads are needed to evaluate a qualification pilot fairly?',
        a: 'We recommend a 30-day evaluation window with at least 60 to 80 qualified inbound enquiries. Across that baseline, teams measure response latency, qualification completion, confirmed walkthroughs (target: 8–10 site visits per month, measured in pilot), and T-2h map show-up ratio.',
      },
      {
        q: 'Why offer 2 specific weekend slots instead of an open question?',
        a: 'Asking "When would you like to visit?" forces buyers into multi-day scheduling friction. Computing IST time dynamically and offering two concrete windows—such as Saturday 11:00 AM or Sunday 3:00 PM—lets prospects reply with a single word so booking triggers immediately.',
      },
      {
        q: 'How does QuickKitAI price technical visibility vs full lead automation?',
        a: 'AEO visibility (schema, llms.txt, static HTML) starts at Tier 01 ₹15,000 one-time (pay after live verified result, ₹0 advance) and Tier 02 ₹25,000/month + ₹20,000 setup (waived for Tier 01 clients) until 15 December 2026. The full 5-agent real-estate workflow is ₹35,000 setup + ₹1,20,000/month.',
      },
    ],
    bodyHtml: `
<section>
  <h2>What Metrics Should Builders Track in a 30-Day Qualification Pilot?</h2>
  <p>Every workflow should be evaluated against 4 concrete numbers recorded over a 30-day window (minimum 60 to 80 inbound enquiries): median first-response latency (&le;12s operational target), 4-stage qualification completion rate, confirmed walkthrough count (target: 8–10 site visits per month, measured in pilot), and physical attendance ratio after T-2h Google Maps dispatch. ${WORK_GUARANTEE_RULE}</p>
</section>`,
  },
  {
    path: 'real-estate-ai-questions',
    sectionName: 'Knowledge Hub',
    sectionUrl: 'https://quickkitai.com/blog',
    title: 'Real Estate AI Agent FAQ & Answers | QuickKitAI',
    description:
      'Clear answers on Indian real estate AI agents, WhatsApp lead qualification, Hinglish voice notes, CRM handoff, site visits, and pilot pricing.',
    keywords:
      'real estate AI FAQ India, property lead qualification, WhatsApp AI, CRM workflows, AI site visit booking',
    heading: 'Real Estate AI Agent Questions & Answers',
    tldr: 'Direct 40–60 word answers to the 5 core questions Indian builders and brokerages ask about AI lead qualification: sub-12s intake, Hinglish Taj Concierge tone, T-24h/T-2h no-show prevention, 20/hr dormant lead safety limits, and transparent pricing without unverified guarantees.',
    summary:
      'Direct, evidence-backed answers on lead qualification, Hinglish WhatsApp workflows, T-24h/T-2h site-visit reminders, CRM handoff, and commercial terms for Indian real-estate teams.',
    links: [
      ['/guides/real-estate-ai-lead-qualification', 'Read the 4-stage qualification guide'],
      ['/services/real-estate', 'Review the 5-agent service scope'],
      ['/contact', 'Ask about a custom workflow'],
    ],
    faqs: [
      {
        q: 'How fast does Raja AI Systems respond to inbound property leads?',
        a: 'Automated webhook intake is engineered to acknowledge new portal and Meta ad enquiries in under 12 seconds, 24 hours a day, using natural WhatsApp text and optional voice notes so evening and weekend buyers never wait 1 to 4 hours for a manual callback.',
      },
      {
        q: 'Can the AI communicate naturally in Hindi and Hinglish?',
        a: 'Yes. All conversational flows follow the courteous Taj Concierge protocol ("Aap", "Ji", concise respectful phrasing) and pair structured WhatsApp text with neural Hindi and Hinglish voice notes rather than flat robotic text-to-speech.',
      },
      {
        q: 'How does the workflow reduce site-visit no-shows?',
        a: 'Agent 3 (CRM Sentinel) dispatches an automated T-24h gate-pass confirmation and a T-2h pre-visit message containing a clickable Google Maps location pin, parking notes, and the assigned senior advisor contact details.',
      },
      {
        q: 'How does the Dormant Lead Recovery engine stay compliant with WhatsApp limits?',
        a: 'Agent 4 filters strictly for CRM leads untouched for 14+ days, sends a non-spammy 9-word plain-text check-in question, respects opt-outs immediately, and enforces a hard ceiling of 20 outbound messages per hour.',
      },
      {
        q: 'What is the pricing and pilot target for real-estate and AEO plans?',
        a: 'The 5-agent real-estate workforce is ₹35,000 setup + ₹1,20,000/month (target: 8–10 site visits per month, measured in pilot across 60–80 enquiries). For AEO alone, Tier 01 is ₹15,000 one-time and Tier 02 is ₹25,000/month + ₹20,000 setup (waived for Tier 01 clients) until 15 December 2026.',
      },
    ],
    bodyHtml: `
<section>
  <h2>How Do We Handle Pricing Transparency &amp; Outcome Claims?</h2>
  <p>${PRICE_LOCK_RULE} ${WAIVER_RULE} ${WORK_GUARANTEE_RULE}</p>
</section>`,
  },
  {
    path: 'blog',
    sectionName: 'Resources',
    sectionUrl: 'https://quickkitai.com/ai-visibility',
    title: 'Real Estate AI & AEO Knowledge Hub | QuickKitAI',
    description:
      'Curated guides on Indian real estate AI lead qualification, WhatsApp workflows, CRM handoff, and AEO technical visibility benchmarks without fluff.',
    keywords:
      'real estate AI guide India, property lead qualification, WhatsApp follow-up, CRM automation, AEO knowledge hub',
    heading: 'Real Estate AI & AEO Knowledge Hub',
    tldr: 'The QuickKitAI Knowledge Hub indexes 6 substantive engineering playbooks, audit scoreboards, and FAQ resources covering Indian real-estate AI workflows and AEO/GEO technical visibility—each maintained with >=350 words, verified 2026-11-29 telemetry, and zero placeholder stubs.',
    summary:
      'Curated technical guides and benchmark documentation on Indian real-estate lead qualification, WhatsApp follow-ups, CRM handoff, and Answer Engine Optimization (AEO).',
    links: [
      ['/guides/real-estate-ai-lead-qualification', '4-Stage Lead Qualification Guide'],
      ['/real-estate-ai-questions', 'Real Estate AI FAQ'],
      ['/proof-of-value', 'Verified 27 Nov Audit Scoreboard'],
    ],
    faqs: [
      {
        q: 'What topics are covered in the QuickKitAI Knowledge Hub?',
        a: 'The hub indexes 6 verified resources: 4-stage real-estate lead qualification, real-estate AI FAQs, Tier 01 & Tier 02 AEO pricing, the 27 November 2026 Audit Scoreboard (DeepSEOAnalysis 99, AEO Toolkit 97, WebCrawler Pro GEO 70), our controlled workflow demo, and SEO readiness checks.',
      },
      {
        q: 'Why does QuickKitAI avoid publishing short 200-word blog stubs?',
        a: 'Search engines and AI answer systems penalize thin filler content without concrete data. Every QuickKitAI guide enforces at least 350 words, >=1.5 verified metrics per 100 words, explicit Prince (Raja) authorship, and authoritative external citations.',
      },
      {
        q: 'How often are Knowledge Hub benchmarks updated?',
        a: 'All pages carry explicit dateModified timestamps—currently 29 November 2026—and are refreshed whenever infrastructure benchmarks (such as 683ms TTFB or 14 sitemap URLs) or commercial deadlines (15 December 2026 price lock) change.',
      },
      {
        q: 'Can businesses adopt the exact AEO playbook shown in these guides?',
        a: 'Yes. Businesses can implement the technical checklist in-house or book Tier 01 (₹15,000 one-time, pay after live verified result, ₹0 advance) delivered in 7 business days, with Setup ₹20,000 waived for Tier 01 clients if upgrading to Tier 02 later.',
      },
    ],
    bodyHtml: `
<section>
  <h2>Which Verified Guides &amp; Playbooks Are Indexed Here?</h2>
  <ul>
    <li><strong><a href="/guides/real-estate-ai-lead-qualification">AI Lead Qualification for Real Estate in India:</a></strong> +91 webhook normalization, 4-stage qualification, IST weekend slot calculation, and T-24h/T-2h reminders.</li>
    <li><strong><a href="/real-estate-ai-questions">Real Estate AI Agent Questions &amp; Answers:</a></strong> 5 detailed answers covering response speed, Hinglish voice notes, 20-messages/hour safety caps, and ₹35,000 / ₹1,20,000 pilot pricing.</li>
    <li><strong><a href="/ai-visibility">AI Visibility &amp; AEO Services (Tier 01 &amp; Tier 02):</a></strong> ${PRICE_LOCK_RULE}</li>
    <li><strong><a href="/proof-of-value">Proof of Value &amp; 27 Nov Audit Scoreboard:</a></strong> Before/After verified results across DeepSEOAnalysis (89→99), AEO Toolkit (88→97), and WebCrawler Pro (GEO 15→70).</li>
    <li><strong><a href="/live-demo">Controlled Workflow Demonstration:</a></strong> 5 staging acceptance checks tested before launching live WhatsApp or CRM automation.</li>
  </ul>
</section>`,
  },
  {
    path: 'about',
    sectionName: 'Company',
    sectionUrl: 'https://quickkitai.com/contact',
    title: 'About QuickKitAI & Raja AI Systems | India',
    description:
      'Meet Prince (Raja) and Raja AI Systems: evidence-first managed AI automation and AEO/GEO engineering for Indian real estate and service businesses.',
    keywords:
      'about Raja AI Systems, Prince Raja, QuickKitAI, managed AI automation India, AEO engineering',
    heading: 'About QuickKitAI & Raja AI Systems',
    tldr: 'Founded by Prince (Raja) in India, Raja AI Systems (QuickKitAI) builds evidence-first managed AI workflows and AEO/GEO search infrastructure—proven by our 27 November 2026 Audit Scoreboard (99/100 DeepSEOAnalysis, 683ms TTFB) and ₹0-advance Pay-After-Result Tier 01 AEO pricing.',
    summary:
      'Raja AI Systems (operating QuickKitAI) is an Indian AI systems and Answer Engine Optimization engineering practice led by Prince (Raja), focused on measurable workflow execution and transparent technical proof.',
    links: [
      ['/services/real-estate', 'Explore Real Estate AI services'],
      ['/ai-visibility', 'Review AEO Tier 01 & Tier 02'],
      ['/contact', 'Contact Prince (Raja)'],
    ],
    faqs: [
      {
        q: 'Who founded and engineers QuickKitAI and Raja AI Systems?',
        a: 'QuickKitAI (quickkitai.com) is founded and architected by Prince (Raja), Chief AI Systems Architect in India. Every technical audit, JSON-LD @graph deployment, and 5-agent workflow integration is reviewed directly by engineering rather than outsourced to anonymous resellers.',
      },
      {
        q: 'Why does QuickKitAI offer ₹0 advance on Tier 01 AEO?',
        a: 'Too many agencies charge ₹30,000+ upfront for vague SEO checklists. With Tier 01: ₹15,000 one-time, pay after live verified result (₹0 advance), you pay only after inspecting live Rich Results and third-party audit passes on your domain.',
      },
      {
        q: 'How can we contact Raja AI Systems directly?',
        a: 'Email <!--email_off-->admin@quickkitai.com<!--/email_off--> with your website URL and workflow scope. Enquiries are reviewed during Indian Standard Time (IST, UTC+05:30) hours with initial technical pre-audits returned within 24 hours.',
      },
      {
        q: 'What is QuickKitAI’s policy on ranking or lead guarantees?',
        a: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports. Pricing locks apply until 15 December 2026 under written scope.',
      },
    ],
    bodyHtml: `
<section>
  <h2>What Does Raja AI Systems Build?</h2>
  <ul>
    <li><strong>Managed AI Operational Workflows:</strong> 5-agent pipelines for Indian real-estate developers, luxury brokerages, and scoped healthcare clinics, handling 24/7 enquiry intake, 4-stage qualification, T-24h/T-2h reminders, and CRM synchronization.</li>
    <li><strong>AEO &amp; GEO Technical Visibility:</strong> Sub-700ms static HTML prerendering (683ms verified TTFB), connected 5-entity JSON-LD <code>@graph</code> schemas, <code>llms.txt</code> protocols, and verified scores up to 99/100 on DeepSEOAnalysis.</li>
    <li><strong>Direct Accountability:</strong> Reach our founder directly at <!--email_off--><a href="mailto:admin@quickkitai.com">admin@quickkitai.com</a><!--/email_off--> for technical scoping prior to 15 December 2026.</li>
  </ul>
</section>`,
  },
  {
    path: 'contact',
    sectionName: 'Company',
    sectionUrl: 'https://quickkitai.com/about',
    title: 'Contact QuickKitAI | Book an AI or AEO Pilot',
    description:
      'Contact Raja AI Systems to scope an AEO visibility audit or managed AI workflow pilot before 15 December 2026. Clear deliverables and written scope.',
    keywords: 'contact Raja AI Systems, QuickKitAI contact, AI automation pilot, AEO audit India',
    heading: 'Contact Raja AI Systems (QuickKitAI)',
    tldr: 'Contact Prince (Raja) at <!--email_off-->admin@quickkitai.com<!--/email_off--> by 15 December 2026 to lock 50% off Tier 01 AEO (₹15,000 one-time, ₹0 advance, 7 business days), Tier 02 AEO (₹25,000/month + ₹20,000 setup, waived for Tier 01 clients), or the 5-Agent Real Estate Pilot (₹35,000 setup + ₹1,20,000/month).',
    summary:
      'Share your website URL, CRM stack, and current enquiry volume via <!--email_off-->admin@quickkitai.com<!--/email_off-->. Availability, integration feasibility, exact pricing, and acceptance criteria are confirmed in writing before any work begins.',
    links: [
      ['/ai-visibility', 'Compare AEO Tier 01 & Tier 02'],
      ['/services/real-estate', 'Review Real Estate AI scope'],
      ['/proof-of-value', 'Inspect 27 Nov Audit Scoreboard'],
    ],
    howTo: {
      name: 'How to Book & Scope an AEO or AI Workflow Engagement',
      description:
        'Four simple steps to receive a baseline technical pre-audit and written project scope from Raja AI Systems.',
      steps: [
        {
          name: 'Select Your Target Plan',
          text: 'Choose Tier 01 AEO (₹15,000 one-time, ₹0 advance), Tier 02 AEO (₹25,000/mo + ₹20,000 setup, waived for Tier 01 clients), or the 5-Agent Real Estate Workforce.',
        },
        {
          name: 'Send Domain & Stack Details',
          text: 'Email <!--email_off-->admin@quickkitai.com<!--/email_off--> with your URL (React, Next.js, or WordPress), WhatsApp Business API status, and CRM.',
        },
        {
          name: 'Review Baseline Pre-Audit (Within 24h)',
          text: 'Receive a timestamped diagnostic covering TTFB latency, H1 structure, schema errors, and /llms.txt readiness.',
        },
        {
          name: 'Confirm Written Scope Before 15 December 2026',
          text: 'Sign off on exact deliverables and lock 50% off introductory rates before the 15 December 2026 deadline.',
        },
      ],
    },
    faqs: [
      {
        q: 'How quickly does QuickKitAI reply to new audit or pilot enquiries?',
        a: 'Messages sent to <!--email_off-->admin@quickkitai.com<!--/email_off--> are reviewed directly by Prince (Raja) during IST (UTC+05:30) business hours, with an initial technical pre-audit covering TTFB, H1 count, schema, and llms.txt typically returned within 24 hours.',
      },
      {
        q: 'What pricing lock applies if I book before 15 December 2026?',
        a: '50% off for a limited period — Tier 01 ₹15,000 instead of ₹30,000, Tier 02 ₹25,000/month instead of ₹50,000/month. Join by 15 December 2026 and your discounted price stays locked — no future price hike for you. After the deadline, regular pricing applies — ₹30,000 one-time for Tier 01 and ₹50,000/month for Tier 02.',
      },
      {
        q: 'Do Tier 01 clients pay the ₹20,000 setup fee if they add Tier 02 later?',
        a: 'No. Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly. Tier 02 monthly billing starts after live report delivery for Month 1.',
      },
      {
        q: 'What details should we include in our first email?',
        a: 'Include your website URL, whether you want AEO visibility or WhatsApp real-estate/clinic automation, and your approximate monthly enquiry count (such as 60 to 80 inbound leads for real-estate pilots).',
      },
    ],
    bodyHtml: `
<section>
  <h2>Direct Contact Channel &amp; Written Scope Policy</h2>
  <p>Send technical enquiries directly to <!--email_off--><a href="mailto:admin@quickkitai.com">admin@quickkitai.com</a><!--/email_off-->. ${TIER2_BILLING_RULE} ${WORK_GUARANTEE_RULE}</p>
</section>`,
  },
  {
    path: 'seo-audit',
    sectionName: 'AI Visibility',
    sectionUrl: 'https://quickkitai.com/ai-visibility',
    title: 'SEO & AI Search Readiness Audit | QuickKitAI',
    description:
      'Technical audit of crawlability, XML sitemaps, schema graphs, metadata, and AEO answer readiness measured against a timestamped baseline.',
    keywords:
      'SEO audit, AI search readiness, AEO audit India, technical SEO, structured data validation',
    heading: 'SEO & AI Search Readiness Audit',
    tldr: 'Our technical readiness audit checks 5 engineering layers—edge TTFB & HTTP 404 hygiene, single-H1 HTML structure, 30–60 char titles / 70–160 char descriptions, connected JSON-LD @graph + FAQPage + HowTo schemas, and /llms.txt presence—remediated in 7 business days under Tier 01 (₹15,000 one-time, ₹0 advance).',
    summary:
      'An engineering-level technical review measuring crawlability, metadata bounds, sitemap health, JSON-LD schema accuracy, and AI answer-engine readiness against a timestamped baseline without ranking guarantees.',
    links: [
      ['/ai-visibility', 'See AEO Tier 01 & Tier 02 pricing'],
      ['/proof-of-value', 'View 27 Nov Audit Scoreboard'],
      ['/contact', 'Request an AEO audit'],
    ],
    howTo: {
      name: 'How QuickKitAI Audits and Fixes SEO & AI Search Readiness',
      description:
        'A 5-step diagnostic and remediation pipeline verified across DeepSEOAnalysis, AEO Toolkit, and WebCrawler Pro.',
      steps: [
        {
          name: 'Probe Edge Latency & HTTP Status Codes',
          text: 'Measure TTFB against our 683ms benchmark, confirm all 14 sitemap routes return 200 OK, and verify invalid paths return real HTTP 404.',
        },
        {
          name: 'Audit HTML Headings & Metadata Bounds',
          text: 'Verify strictly 1 H1 heading per route, zero H1 tags in noscript, titles between 30-60 characters, and descriptions between 70-160 characters.',
        },
        {
          name: 'Validate Connected JSON-LD @graph',
          text: 'Test Organization, WebSite, WebPage, Article, BreadcrumbList, FAQPage, and HowTo schemas with explicit Person author and 2026-11-29 dateModified.',
        },
        {
          name: 'Inspect robots.txt, llms.txt & Email Guards',
          text: 'Ensure GPTBot, OAI-SearchBot, ClaudeBot, and PerplexityBot are allowed, /llms.txt is valid UTF-8, and emails use <!--email_off--> protection.',
        },
        {
          name: 'Deliver Before-and-After Scoreboard Proof',
          text: 'Re-run third-party tools and verify all pages exceed 350 words with 0 orphan links before Tier 01 invoicing.',
        },
      ],
    },
    faqs: [
      {
        q: 'Why do React and Vite SPAs often fail AI search and AEO audits?',
        a: 'Client-side SPAs serve nearly empty HTML shells or duplicate homepage H1 headings to non-JS bots like GPTBot and PerplexityBot. Static prerendering fixes initial HTML, injects route-specific schemas, and eliminates thin-content penalties across every sitemap URL.',
      },
      {
        q: 'What scores can technical AEO fixes achieve on third-party tools?',
        a: 'On quickkitai.com on 27 November 2026, our technical upgrades moved DeepSEOAnalysis from 89 to 99 (AI Vis 73 to 94), AEO Toolkit from 88 Grade B to 97 Grade A, and WebCrawler Pro GEO from 15 to 70 (SEO 100).',
      },
      {
        q: 'How much does it cost to fix audit findings under Tier 01?',
        a: 'Tier 01: ₹15,000 one-time, pay after live verified result (₹0 advance), delivered in 7 business days. Join by 15 December 2026 to lock 50% off the regular ₹30,000 rate, and Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly.',
      },
      {
        q: 'Does passing a technical audit guarantee top Google or Perplexity rankings?',
        a: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports. Clean technical infrastructure removes crawl barriers so your verified content can compete fairly.',
      },
    ],
    bodyHtml: `
<section>
  <h2>What Thresholds Must Every Audited Page Pass?</h2>
  <p>Every route must pass strictly 1 <code>&lt;h1&gt;</code>, 30–60 char title, 70–160 char meta description, &ge;350 words, &ge;1.5 verified metrics per 100 words, <code>FAQPage</code> + <code>Article</code> + <code>BreadcrumbList</code> JSON-LD, <code>.gov</code>/Schema.org citations, and 0 orphan pages across all 14 sitemap routes.</p>
</section>`,
  },
  {
    path: 'privacy',
    sectionName: 'Legal',
    sectionUrl: 'https://quickkitai.com/terms',
    title: 'Privacy Policy | QuickKitAI & Raja AI Systems',
    description:
      'Privacy policy for QuickKitAI and Raja AI Systems covering website enquiries, client portal data handling, and connected third-party services.',
    keywords:
      'Raja AI Systems privacy policy, QuickKitAI data handling, enquiry privacy, WhatsApp CRM privacy',
    heading: 'QuickKitAI Privacy Policy for Client & Lead Data',
    tldr: 'QuickKitAI collects only the enquiry, authentication, and technical diagnostic data required to deliver requested AEO audits or managed AI workflows. We never sell personal data, retain standard enquiry logs for 30 to 90 days, and fulfill deletion requests to <!--email_off-->admin@quickkitai.com<!--/email_off--> within 7 business days.',
    summary:
      'Privacy disclosures for quickkitai.com covering website enquiry forms, authenticated client portals, operational telemetry, third-party APIs, and data deletion requests.',
    links: [
      ['/terms', 'Read Terms of Service'],
      ['/about', 'Learn about Raja AI Systems'],
      ['/contact', 'Submit a privacy or deletion request'],
    ],
    faqs: [
      {
        q: 'What personal data does QuickKitAI collect from website visitors?',
        a: 'We collect only contact details voluntarily submitted in enquiry forms or sent to <!--email_off-->admin@quickkitai.com<!--/email_off--> (name, email, +91 phone number, domain, and workflow notes), authenticated portal credentials on /client or /admin, and anonymous edge telemetry like HTTP status codes and TTFB latency.',
      },
      {
        q: 'Does Raja AI Systems sell or share enquiry data with third-party brokers?',
        a: 'No. QuickKitAI never sells, rents, or trades client or prospect contact lists. Subprocessors such as Vercel hosting, Firebase Authentication, or client-authorized WhatsApp Business API and CRM providers are used solely to operate contracted workflows.',
      },
      {
        q: 'How long are website enquiry and pilot logs retained?',
        a: 'Standard inactive enquiry records are retained only as long as operationally necessary—typically 30 to 90 days for diagnostic follow-up—unless governed by an active signed client retainer or deleted earlier upon written request.',
      },
      {
        q: 'How can I request access or deletion of my contact records?',
        a: 'Email <!--email_off-->admin@quickkitai.com<!--/email_off--> from your registered address specifying access, correction, export, or deletion. Requests are acknowledged within 2 business days and completed within 7 business days.',
      },
    ],
    bodyHtml: `
<section>
  <h2>How Does QuickKitAI Handle Enquiries, Portals &amp; Retention?</h2>
  <ul>
    <li><strong>Enquiry &amp; Audit Data:</strong> Name, business email, +91 phone number, and domain URL submitted for AEO audits or workflow scoping.</li>
    <li><strong>Authenticated Portals:</strong> Firebase Authentication tokens strictly for authorized access to <code>/client</code> and <code>/admin</code> (disallowed from public indexing in <code>robots.txt</code>).</li>
    <li><strong>Privacy Contact:</strong> Reach our data controller directly at <!--email_off--><a href="mailto:admin@quickkitai.com">admin@quickkitai.com</a><!--/email_off-->.</li>
  </ul>
</section>`,
  },
  {
    path: 'terms',
    sectionName: 'Legal',
    sectionUrl: 'https://quickkitai.com/privacy',
    title: 'Terms of Service | QuickKitAI & Raja AI Systems',
    description:
      'Service terms for QuickKitAI and Raja AI Systems covering Tier 01 pay-after-result, Tier 02 setup waiver, 15 December 2026 price lock, and billing.',
    keywords:
      'Raja AI Systems terms of service, QuickKitAI terms, Tier 01 pay after result, 15 December 2026 price lock',
    heading: 'Terms of Service',
    tldr: 'All QuickKitAI engagements follow written scope acceptance and transparent billing: Tier 01 (₹15,000 one-time, ₹0 advance, pay after live verified result), Tier 02 (₹25,000/month + ₹20,000 setup, waived for Tier 01 clients), 50% introductory price-lock by 15 December 2026, and zero unverified ranking guarantees.',
    summary:
      'Commercial terms governing quickkitai.com usage, written project scopes, Tier 01 pay-after-verified-result billing, Tier 02 setup waivers, 15 December 2026 price-lock rules, and zero lock-in cancellation.',
    links: [
      ['/privacy', 'Read Privacy Policy'],
      ['/ai-visibility', 'Review AEO pricing tiers'],
      ['/contact', 'Request a written service scope'],
    ],
    faqs: [
      {
        q: 'When is payment due for Tier 01 and Tier 02 AEO services?',
        a: 'Tier 01: ₹15,000 one-time, pay after live verified result (₹0 advance), invoiced only after live verification within 7 business days. For Tier 02 (₹25,000/month), first month is paid after live report delivery; Month 2+ is paid in advance at the start of the month, with zero lock-in and customizable scope.',
      },
      {
        q: 'When is the ₹20,000 Tier 02 setup fee waived?',
        a: 'Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly. This avoids charging existing Tier 01 clients twice for technical foundation engineering.',
      },
      {
        q: 'What happens after the 15 December 2026 pricing deadline?',
        a: '50% off for a limited period — Tier 01 ₹15,000 instead of ₹30,000, Tier 02 ₹25,000/month instead of ₹50,000/month. Join by 15 December 2026 and your discounted price stays locked — no future price hike for you. After the deadline, regular pricing applies — ₹30,000 one-time for Tier 01 and ₹50,000/month for Tier 02.',
      },
      {
        q: 'Does QuickKitAI guarantee search rankings, AI citations, or client revenue?',
        a: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports. Rolling 30-day retainers may be cancelled with 7 days written notice to <!--email_off-->admin@quickkitai.com<!--/email_off--> prior to the next cycle.',
      },
    ],
    bodyHtml: `
<section>
  <h2>What Are the Complete Commercial, Waiver &amp; Cancellation Rules?</h2>
  <ul>
    <li><strong>Tier 01 &amp; Tier 02 Pricing &amp; Waiver:</strong> Tier 01: ₹15,000 one-time, pay after live verified result (₹0 advance). Tier 02: ₹25,000/month + ₹20,000 setup. ${WAIVER_RULE}</li>
    <li><strong>Tier 02 Billing Schedule:</strong> ${TIER2_BILLING_RULE}</li>
    <li><strong>Limited-Period 15 December 2026 Price Lock:</strong> ${PRICE_LOCK_RULE}</li>
    <li><strong>Managed Real Estate AI Workforce:</strong> ₹35,000 setup + ₹1,20,000/month retainer (target: 8–10 site visits per month, measured in pilot across 60–80 enquiries).</li>
    <li><strong>Work Verification &amp; Support:</strong> ${WORK_GUARANTEE_RULE} Send billing or scope notices to <!--email_off--><a href="mailto:admin@quickkitai.com">admin@quickkitai.com</a><!--/email_off-->.</li>
  </ul>
</section>`,
  },
];

const htmlEscape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

function replaceMeta(html, attribute, key, value) {
  const regex = new RegExp(`(<meta\\s+${attribute}=["']${key}["']\\s+content=["'])[^"']*(["'])`, 'i');
  if (!regex.test(html)) throw new Error(`Cannot find metadata tag ${attribute}=${key}`);
  return html.replace(regex, `$1${htmlEscape(value)}$2`);
}

function replaceTagContent(html, opening, closing, replacement) {
  const start = html.indexOf(opening);
  const end = html.indexOf(closing, start);
  if (start < 0 || end < 0) throw new Error(`Cannot find ${opening}...${closing}`);
  return html.slice(0, start + opening.length) + htmlEscape(replacement) + html.slice(end);
}

function replaceRootDiv(html, replacementInnerHtml) {
  const startMatch = html.match(/<div\s+id=["']root["'][^>]*>/i);
  if (!startMatch) throw new Error('Cannot find <div id="root">');
  const openStart = startMatch.index;
  const openEnd = openStart + startMatch[0].length;
  let depth = 1;
  const tagRegex = /<\/?div\b[^>]*>/gi;
  tagRegex.lastIndex = openEnd;
  let match;
  while ((match = tagRegex.exec(html)) !== null) {
    if (match[0].startsWith('</')) {
      depth -= 1;
      if (depth === 0) {
        return (
          html.slice(0, openStart) +
          `<div id="root">${replacementInnerHtml}</div>` +
          html.slice(match.index + match[0].length)
        );
      }
    } else if (!match[0].endsWith('/>')) {
      depth += 1;
    }
  }
  throw new Error('Unclosed <div id="root">');
}

function sanitizeShellJsonLd(html) {
  return html.replace(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi, (full, jsonText) => {
    try {
      const parsed = JSON.parse(jsonText.trim());
      if (Array.isArray(parsed['@graph'])) {
        const kept = parsed['@graph'].filter((node) => node['@type'] === 'Organization' || node['@type'] === 'WebSite');
        if (kept.length === 0) return '';
        return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': kept })}</script>`;
      }
      if (parsed['@type'] === 'Organization' || parsed['@type'] === 'WebSite') {
        return full;
      }
      return '';
    } catch {
      return full;
    }
  });
}

function stripNoscriptH1(html) {
  return html.replace(/<noscript>[\s\S]*?<\/noscript>/gi, (block) =>
    block
      .replace(/<h1([^>]*)>/gi, '<p style="font-size:1.75rem;font-weight:800">')
      .replace(/<\/h1>/gi, '</p>')
  );
}

function protectEmailsInBody(html) {
  const bodyIdx = html.indexOf('<body');
  if (bodyIdx < 0) return html;
  const head = html.slice(0, bodyIdx);
  const body = html.slice(bodyIdx);
  const parts = body.split(/(<!--email_off-->[\s\S]*?<!--\/email_off-->)/gi);
  const protectedBody = parts
    .map((part, i) => {
      if (i % 2 === 1) return part; // already inside <!--email_off-->...<!--/email_off-->
      let out = part.replace(
        /<a\b[^>]*href=["']mailto:[^"']*["'][^>]*>[\s\S]*?<\/a>/gi,
        (m) => `<!--email_off-->${m}<!--/email_off-->`
      );
      // Protect any remaining bare email addresses not inside an email_off block
      const subParts = out.split(/(<!--email_off-->[\s\S]*?<!--\/email_off-->)/gi);
      return subParts
        .map((sub, j) =>
          j % 2 === 1
            ? sub
            : sub.replace(/[a-z0-9._%+-]+@quickkitai\.com/gi, (m) => `<!--email_off-->${m}<!--/email_off-->`)
        )
        .join('');
    })
    .join('');
  return head + protectedBody;
}

const stripTags = (s) => s.replace(/<[^>]+>/g, '').replace(/<!--\/?email_off-->/g, '');

const fullSiteNavLinks = ALL_SITEMAP_LINKS.map(
  ([href, label]) => `<li><a href="${href}">${htmlEscape(label)}</a></li>`
).join('');

for (const page of pages) {
  if (page.title.length < 30 || page.title.length > 60) {
    throw new Error(`Title length out of 30-60 bounds for ${page.path}: ${page.title.length} ("${page.title}")`);
  }
  if (page.description.length < 70 || page.description.length > 160) {
    throw new Error(`Description length out of 70-160 bounds for ${page.path}: ${page.description.length} ("${page.description}")`);
  }

  const canonical = `https://quickkitai.com/${page.path}`;
  let html = shell;
  html = sanitizeShellJsonLd(html);
  html = html.replace(/<main\s+id=["']seo-home-summary["'][\s\S]*?<\/main>/gi, '');
  html = stripNoscriptH1(html);

  html = replaceTagContent(html, '<title>', '</title>', page.title);
  html = replaceMeta(html, 'name', 'description', page.description);
  html = replaceMeta(html, 'name', 'keywords', page.keywords);
  html = replaceMeta(html, 'property', 'og:title', page.title);
  html = replaceMeta(html, 'property', 'og:description', page.description);
  html = replaceMeta(html, 'property', 'og:url', canonical);
  html = replaceMeta(html, 'name', 'twitter:title', page.title);
  html = replaceMeta(html, 'name', 'twitter:description', page.description);

  const canonicalRegex = /(<link\s+rel=["']canonical["']\s+href=["'])[^"']*(["'])/i;
  if (!canonicalRegex.test(html)) throw new Error(`Cannot find canonical tag for ${page.path}`);
  html = html.replace(canonicalRegex, `$1${canonical}$2`);

  const relatedLinks = page.links.map(([href, label]) => `<li><a href="${href}">${htmlEscape(label)}</a></li>`).join('');

  const howToSectionHtml = page.howTo
    ? `<section aria-label="Step-by-step workflow"><h2>${htmlEscape(page.howTo.name)}</h2><p>${htmlEscape(page.howTo.description)}</p><ol>${page.howTo.steps
        .map((s) => `<li><strong>${htmlEscape(s.name)}:</strong> ${s.text}</li>`)
        .join('')}</ol></section>`
    : '';

  const faqSectionHtml = `<section aria-label="Frequently asked questions"><h2>Frequently Asked Questions</h2>${page.faqs
    .map((f) => `<article><h3>${htmlEscape(f.q)}</h3><p>${f.a}</p></article>`)
    .join('')}</section>`;

  const readableSummary = `<main id="seo-prerendered-summary" class="seo-crawler-content" aria-label="Page summary">
  <nav aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="${page.sectionUrl.replace('https://quickkitai.com', '')}">${htmlEscape(page.sectionName)}</a></li><li aria-current="page">${htmlEscape(page.heading)}</li></ol></nav>
  <h1>${htmlEscape(page.heading)}</h1>
  <p class="article-meta">By <strong>Prince (Raja)</strong>, Founder &amp; Chief AI Systems Architect · Last updated: <time datetime="${DATE_MODIFIED}">29 November 2026</time></p>
  <section aria-label="TL;DR summary"><h2>What Is the Bottom-Line-Up-Front (TL;DR) Summary?</h2><p><strong>Answer-First Summary:</strong> ${page.tldr}</p></section>
  <p class="summary-lead">${page.summary}</p>
  ${page.bodyHtml}
  ${howToSectionHtml}
  ${faqSectionHtml}
  ${buildExternalReferencesHtml(page.path === 'services/healthcare')}
  <nav aria-label="Related pages"><h2>Related Pages</h2><ul>${relatedLinks}</ul></nav>
  <nav aria-label="All public QuickKitAI routes"><h2>Complete Site Directory (14 Indexed Routes)</h2><ul>${fullSiteNavLinks}</ul></nav>
  <p>Interactive controls load with JavaScript. Offer availability, integration scope, and measurable acceptance outcomes are confirmed in writing for each client deployment.</p>
</main>`;

  const preloaderHtml = `<div class="initial-preloader"><div class="preloader-glow"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0b0d11" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg></div><div class="preloader-text">QUICKKITAI <span style="color:#f59e0b">×</span> RAJA AI SYSTEMS</div></div>`;
  html = replaceRootDiv(html, `${preloaderHtml}${readableSummary}`);
  html = protectEmailsInBody(html);

  const graphEntities = [
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': 'https://quickkitai.com/#website' },
      publisher: { '@id': 'https://quickkitai.com/#organization' },
      breadcrumb: { '@id': `${canonical}#breadcrumb` },
      datePublished: DATE_PUBLISHED,
      dateModified: DATE_MODIFIED,
    },
    {
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: page.heading,
      name: page.title,
      description: page.description,
      url: canonical,
      mainEntityOfPage: { '@id': `${canonical}#webpage` },
      author: {
        '@type': 'Person',
        name: 'Prince (Raja)',
        url: 'https://quickkitai.com/about',
      },
      publisher: { '@id': 'https://quickkitai.com/#organization' },
      datePublished: DATE_PUBLISHED,
      dateModified: DATE_MODIFIED,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://quickkitai.com/' },
        { '@type': 'ListItem', position: 2, name: page.sectionName, item: page.sectionUrl },
        { '@type': 'ListItem', position: 3, name: page.heading, item: canonical },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: stripTags(f.q),
        acceptedAnswer: {
          '@type': 'Answer',
          text: stripTags(f.a),
        },
      })),
    },
  ];

  if (page.howTo) {
    graphEntities.push({
      '@type': 'HowTo',
      '@id': `${canonical}#howto`,
      name: page.howTo.name,
      description: page.howTo.description,
      step: page.howTo.steps.map((s, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: stripTags(s.name),
        text: stripTags(s.text),
        url: canonical,
      })),
    });
  }

  const routeGraph = {
    '@context': 'https://schema.org',
    '@graph': graphEntities,
  };
  html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(routeGraph)}</script>\n  </head>`);

  const h1Count = (html.match(/<h1\b[^>]*>/gi) || []).length;
  if (h1Count !== 1) {
    throw new Error(`Expected strictly 1 <h1> in ${page.path}, found ${h1Count}`);
  }

  const outputDir = join(dist, page.path);
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, 'index.html'), html);
}

// Emit static 404.html for non-existent paths on Vercel
let notFoundHtml = sanitizeShellJsonLd(shell).replace(/<main\s+id=["']seo-home-summary["'][\s\S]*?<\/main>/gi, '');
notFoundHtml = stripNoscriptH1(notFoundHtml);
notFoundHtml = replaceTagContent(notFoundHtml, '<title>', '</title>', '404 Page Not Found | QuickKitAI & Raja AI Systems');
notFoundHtml = replaceMeta(notFoundHtml, 'name', 'robots', 'noindex, nofollow');
notFoundHtml = replaceRootDiv(
  notFoundHtml,
  `<main style="max-width:720px;margin:80px auto;padding:24px;font-family:Outfit,sans-serif"><h1>404 — Page Not Found</h1><p>The URL you requested does not exist on quickkitai.com. Contact <!--email_off-->admin@quickkitai.com<!--/email_off--> or explore our verified public pages below:</p><ul>${fullSiteNavLinks}</ul></main>`
);
notFoundHtml = protectEmailsInBody(notFoundHtml);
await writeFile(join(dist, '404.html'), notFoundHtml);

console.log(
  `Pre-rendered ${pages.length} public routes + 404.html (FAQPage 13/13, HowTo 8/8 process routes, email_off guards, 29 Nov 2026 freshness, 15 Dec 2026 price lock, Audit Scoreboard).`
);
