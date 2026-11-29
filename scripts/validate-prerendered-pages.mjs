import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const pages = [
  ['services/real-estate', 'Real Estate AI Automation in India | QuickKitAI'],
  ['services/healthcare', 'Healthcare Clinic AI Automation India | QuickKitAI'],
  ['guides/real-estate-ai-lead-qualification', 'Real Estate AI Lead Qualification Guide | QuickKitAI'],
  ['real-estate-ai-questions', 'Real Estate AI Agent FAQ & Answers | QuickKitAI'],
  ['blog', 'Real Estate AI & AEO Knowledge Hub | QuickKitAI'],
  ['ai-visibility', 'AI Visibility & AEO Services India | QuickKitAI'],
  ['proof-of-value', 'Proof of Value: AI Automation & AEO | QuickKitAI'],
  ['live-demo', 'Live AI Workflow Demonstration | QuickKitAI'],
  ['about', 'About QuickKitAI & Raja AI Systems | India'],
  ['contact', 'Contact QuickKitAI | Book an AI or AEO Pilot'],
  ['seo-audit', 'SEO & AI Search Readiness Audit | QuickKitAI'],
  ['privacy', 'Privacy Policy | QuickKitAI & Raja AI Systems'],
  ['terms', 'Terms of Service | QuickKitAI & Raja AI Systems'],
];

const processRoutes = new Set([
  'ai-visibility',
  'proof-of-value',
  'seo-audit',
  'services/real-estate',
  'services/healthcare',
  'guides/real-estate-ai-lead-qualification',
  'live-demo',
  'contact',
]);

const sitemapPaths = [
  '/',
  '/ai-visibility',
  '/proof-of-value',
  '/live-demo',
  '/services/real-estate',
  '/services/healthcare',
  '/guides/real-estate-ai-lead-qualification',
  '/real-estate-ai-questions',
  '/blog',
  '/seo-audit',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
];

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const unesc = (s) => s.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>');

for (const [path, title] of pages) {
  const html = await readFile(new URL(`../dist/${path}/index.html`, import.meta.url), 'utf8');
  const url = `https://quickkitai.com/${path}`;

  assert.ok(title.length >= 30 && title.length <= 60, `${path} expected title length must be 30-60 chars (got ${title.length})`);
  assert.ok(html.includes(`<title>${esc(title)}</title>`), `${path} should have route-specific title in the initial HTML`);

  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  assert.ok(descMatch, `${path} must have meta description`);
  const desc = unesc(descMatch[1]);
  assert.ok(desc.length >= 70 && desc.length <= 160, `${path} meta description must be 70-160 chars (got ${desc.length})`);

  assert.ok(html.includes(`<link rel="canonical" href="${url}" />`), `${path} should have a route-specific canonical in the initial HTML`);
  assert.ok(html.includes('id="seo-prerendered-summary"'), `${path} should have readable initial HTML content`);
  assert.ok(!html.includes('id="seo-home-summary"'), `${path} must strip #seo-home-summary from shell`);

  const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
  assert.equal(h1Matches.length, 1, `${path} must have strictly 1 <h1> (found ${h1Matches.length})`);

  assert.ok(html.includes('"@type":"WebPage"') && html.includes(`"url":"${url}"`), `${path} should include page-specific WebPage schema`);
  assert.ok(html.includes('"@type":"Article"'), `${path} should include Article schema`);
  assert.ok(html.includes('"@type":"Person"') && html.includes('"name":"Prince (Raja)"'), `${path} should include Person author Prince (Raja)`);
  assert.ok(html.includes('"@type":"BreadcrumbList"'), `${path} should include BreadcrumbList schema`);
  assert.ok(html.includes('"@type":"FAQPage"'), `${path} should include FAQPage schema`);
  assert.ok(html.includes('2026-11-29'), `${path} should include dateModified 2026-11-29`);
  assert.ok(html.includes('Last updated:') && html.includes('29 November 2026'), `${path} should include visible Last updated: 29 November 2026`);
  assert.ok(html.includes('Prince (Raja)'), `${path} should include visible author byline`);

  if (processRoutes.has(path)) {
    assert.ok(html.includes('"@type":"HowTo"'), `${path} process route must include HowTo schema`);
  }

  const summaryMatch = html.match(/<main id="seo-prerendered-summary"[\s\S]*?<\/main>/i);
  assert.ok(summaryMatch, `${path} should wrap summary in <main id="seo-prerendered-summary">`);
  const summaryHtml = summaryMatch[0];

  const questionHeadings = summaryHtml.match(/<h[23][^>]*>[^<]*\?<\/h[23]>/gi) || [];
  assert.ok(questionHeadings.length >= 3, `${path} must have >= 3 question-phrased H2/H3 headings (found ${questionHeadings.length})`);

  assert.ok(
    /https:\/\/(?:digital\.gov|www\.nist\.gov|www\.ftc\.gov|www\.who\.int|pubmed\.ncbi\.nlm\.nih\.gov)/i.test(summaryHtml),
    `${path} must include authoritative .gov / who.int / pubmed external link`
  );
  if (path === 'services/healthcare') {
    assert.ok(summaryHtml.includes('https://www.who.int/') && summaryHtml.includes('https://pubmed.ncbi.nlm.nih.gov/'), 'services/healthcare must link WHO and PubMed');
  }

  const plainText = summaryHtml
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = plainText.split(' ').filter(Boolean).length;
  assert.ok(wordCount >= 350, `${path} must have >= 350 words (got ${wordCount})`);

  const bodyStart = html.indexOf('<body');
  const bodyHtml = bodyStart >= 0 ? html.slice(bodyStart) : html;
  const bodyWithoutProtectedEmails = bodyHtml.replace(/<!--email_off-->[\s\S]*?<!--\/email_off-->/gi, '');
  assert.ok(!/admin@quickkitai\.com/i.test(bodyWithoutProtectedEmails), `${path} has unprotected admin@quickkitai.com outside <!--email_off-->`);

  for (const banned of [
    '8-10 site visits guarantee',
    'site-visit guarantee',
    'site visits guarantee',
    'fully refunded',
    '30 november',
    'nov 30',
    '30 nov',
    'locked for life',
    'lifetime lock',
    'webcrawler.pro/report/',
  ]) {
    assert.ok(!html.toLowerCase().includes(banned), `${path} contains prohibited/stale wording: ${banned}`);
  }

  for (const routeHref of sitemapPaths) {
    assert.ok(html.includes(`href="${routeHref}"`), `${path} must link to sitemap route ${routeHref}`);
  }

  if (path === 'privacy') {
    assert.ok(
      html.includes('<h1>QuickKitAI Privacy Policy for Client &amp; Lead Data</h1>'),
      'privacy must use clear topic+entity H1 heading'
    );
  }

  if (path === 'ai-visibility') {
    assert.ok(html.includes('₹15,000') && html.includes('₹25,000') && html.includes('₹20,000'), 'ai-visibility must display Tier 01 and Tier 02 pricing');
    assert.ok(html.includes('Setup ₹20,000 waived for Tier 01 clients'), 'ai-visibility must include exact Tier 02 waiver line');
    assert.ok(html.includes('15 December 2026') && html.includes('stays locked'), 'ai-visibility must include 15 December 2026 price-lock wording');
    assert.ok(
      html.includes('We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.'),
      'ai-visibility must include exact work-guarantee wording'
    );
  }

  if (path === 'proof-of-value') {
    for (const token of [
      'TcUilfilR5lb',
      'xkKxi_u03qpV',
      '9NRBC9Otde5q',
      'https://deepseoanalysis.com/report/9NRBC9Otde5q',
      'https://webcrawler.pro/app/?scan=be9fdf2d-20261127-122704',
      'https://webcrawler.pro/app/?scan=f0463973-20261127-134152',
      'https://webcrawler.pro/app/?scan=fa5fe373-20261129-033339',
      '44/44 passed',
      'Re-run required',
      'https://deepseoanalysis.com/',
      'https://lucas.advancelabs.dev/tools/audit',
      'https://webcrawler.pro/',
    ]) {
      assert.ok(html.includes(token), `proof-of-value Audit Scoreboard missing ${token}`);
    }
  }
}

console.log(
  `Static HTML validation passed for ${pages.length} public routes (FAQPage 13/13, HowTo 8/8, >=3 question headings, .gov/WHO citations, email_off guards, 29 Nov 2026, 15 Dec 2026 price lock, Audit Scoreboard, >=350 words).`
);
