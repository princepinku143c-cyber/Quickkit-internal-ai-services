import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface HowToData {
  name: string;
  description: string;
  steps: string[];
}

interface SeoMetaProps {
  title: string;
  description: string;
  keywords: string;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
  schemaObj?: object;
  articleBody?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  authorUrl?: string;
  breadcrumbs?: BreadcrumbItem[];
  includeArticle?: boolean;
  faq?: FAQItem[];
  howTo?: HowToData;
}

const DEFAULT_DATE_PUBLISHED = '2026-11-18T12:00:00+05:30';
const DEFAULT_DATE_MODIFIED = '2026-11-29T09:00:00+05:30';

export const PUBLIC_SITEMAP_LINKS: { label: string; to: string }[] = [
  { label: 'Home', to: '/' },
  { label: 'AI Visibility & AEO', to: '/ai-visibility' },
  { label: 'Proof of Value', to: '/proof-of-value' },
  { label: 'Live Demo', to: '/live-demo' },
  { label: 'Real Estate AI', to: '/services/real-estate' },
  { label: 'Healthcare AI', to: '/services/healthcare' },
  { label: 'Lead Qualification Guide', to: '/guides/real-estate-ai-lead-qualification' },
  { label: 'Real Estate AI FAQs', to: '/real-estate-ai-questions' },
  { label: 'Knowledge Hub', to: '/blog' },
  { label: 'SEO Audit', to: '/seo-audit' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
];

export const AUTHORITATIVE_DOCS_LINKS: { label: string; href: string }[] = [
  {
    label: 'Google Rich Results & Structured Data Docs',
    href: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data',
  },
  {
    label: 'Schema.org Vocabulary',
    href: 'https://schema.org/',
  },
  {
    label: 'llms.txt Specification (llmstxt.org)',
    href: 'https://llmstxt.org/',
  },
  {
    label: 'U.S. Digital.gov Plain-Language & Accessibility Guides',
    href: 'https://digital.gov/',
  },
  {
    label: 'NIST Artificial Intelligence Risk Management Framework',
    href: 'https://www.nist.gov/ai',
  },
  {
    label: 'FTC Business Guidance on Truthful Advertising',
    href: 'https://www.ftc.gov/business-guidance',
  },
];

function buildDefaultBreadcrumbs(canonicalUrl: string, pageTitle: string): BreadcrumbItem[] {
  let pathname = '/';
  try {
    pathname = new URL(canonicalUrl).pathname || '/';
  } catch {
    pathname = '/';
  }
  const items: BreadcrumbItem[] = [{ name: 'Home', url: 'https://quickkitai.com/' }];
  if (pathname === '/') return items;

  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 1) {
    const section = segments[0].replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    const sectionUrl =
      segments[0] === 'services'
        ? 'https://quickkitai.com/services/real-estate'
        : segments[0] === 'guides'
          ? 'https://quickkitai.com/blog'
          : `https://quickkitai.com/${segments[0]}`;
    items.push({ name: section, url: sectionUrl });
  }
  items.push({ name: pageTitle.split('|')[0].trim(), url: canonicalUrl });
  return items;
}

export const SeoMeta: React.FC<SeoMetaProps> = ({
  title,
  description,
  keywords,
  ogImage,
  ogType = 'website',
  canonical,
  schemaObj,
  articleBody,
  datePublished = DEFAULT_DATE_PUBLISHED,
  dateModified = DEFAULT_DATE_MODIFIED,
  authorName = 'Prince (Raja)',
  authorUrl = 'https://quickkitai.com/about',
  breadcrumbs,
  includeArticle = true,
  faq,
  howTo,
}) => {
  const siteName = 'Raja AI Systems';
  const defaultOgImage = ogImage || 'https://quickkitai.com/og-image.png';
  // Canonicals must always point to the production domain and exclude query/hash tracking parameters.
  const canonicalUrl = canonical || (typeof window !== 'undefined' ? `https://quickkitai.com${window.location.pathname}` : 'https://quickkitai.com');
  const hasBrand = /Raja AI Systems|QuickKit\s?AI/i.test(title);
  const fullTitle = hasBrand ? title : `${title} | Raja AI Systems`;

  const personAuthor = {
    '@type': 'Person',
    name: authorName,
    url: authorUrl,
  };

  const publisherRef = {
    '@type': 'Organization',
    '@id': 'https://quickkitai.com/#organization',
    name: siteName,
    url: 'https://quickkitai.com',
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://quickkitai.com/#organization',
    name: siteName,
    alternateName: 'QuickKitAI',
    url: 'https://quickkitai.com',
    founder: personAuthor,
    description: 'Managed AI automation and evidence-first AEO/GEO visibility systems for Indian real estate teams, with healthcare workflows available as secondary services.',
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: fullTitle,
    description,
    datePublished,
    dateModified,
    author: personAuthor,
    publisher: publisherRef,
  };

  const articleSchema = includeArticle
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: fullTitle,
        description,
        ...(articleBody ? { articleBody } : {}),
        mainEntityOfPage: canonicalUrl,
        url: canonicalUrl,
        author: personAuthor,
        datePublished,
        dateModified,
        publisher: publisherRef,
      }
    : null;

  const crumbItems = breadcrumbs && breadcrumbs.length > 0 ? breadcrumbs : buildDefaultBreadcrumbs(canonicalUrl, fullTitle);
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbItems.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };

  const faqSchema =
    faq && faq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
          })),
        }
      : null;

  const howToSchema =
    howTo && howTo.steps.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: howTo.name,
          description: howTo.description,
          step: howTo.steps.map((text, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            name: `Step ${idx + 1}`,
            text,
          })),
        }
      : null;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={authorName} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={defaultOgImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={siteName} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={defaultOgImage} />

      <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      {articleSchema && (
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      )}
      {faqSchema && (
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      )}
      {howToSchema && (
        <script type="application/ld+json">{JSON.stringify(howToSchema)}</script>
      )}
      {schemaObj && (
        <script type="application/ld+json">{JSON.stringify(schemaObj)}</script>
      )}
    </Helmet>
  );
};

export const EditorialMetaBar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400 ${className}`}>
    <span className="font-semibold text-slate-300">Last updated: 29 Nov 2026</span>
    <span aria-hidden="true">·</span>
    <span>
      Author:{' '}
      <Link to="/about" className="font-semibold text-amber-300 underline underline-offset-4 hover:text-amber-200">
        Prince / Raja
      </Link>
    </span>
  </div>
);

export const ProtectedEmail: React.FC<{ className?: string }> = ({ className = 'text-amber-300 underline underline-offset-4' }) => {
  const handleEmailClick = () => {
    const address = ['admin', 'quickkitai.com'].join('@');
    window.location.href = `mailto:${address}?subject=QuickKitAI%20%2F%20Raja%20AI%20Systems%20Enquiry`;
  };
  return (
    <button type="button" onClick={handleEmailClick} className={`inline font-semibold cursor-pointer bg-transparent border-0 p-0 ${className}`}>
      <span>admin</span>
      <span aria-hidden="true">&#64;</span>
      <span>quickkitai.com</span>
    </button>
  );
};

export const FAQSection: React.FC<{ items: FAQItem[]; heading?: string }> = ({
  items,
  heading = 'Frequently asked questions',
}) => (
  <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
    <h2 className="text-2xl font-black text-white">{heading}</h2>
    <div className="mt-6 space-y-4">
      {items.map(({ question, answer }) => (
        <article key={question} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="text-base font-bold text-white md:text-lg">{question}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-300">{answer}</p>
        </article>
      ))}
    </div>
  </section>
);

export const HowToSection: React.FC<{ howTo: HowToData }> = ({ howTo }) => (
  <section className="mt-12 rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.04] p-6 md:p-8">
    <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">Step-by-Step Workflow</p>
    <h2 className="mt-2 text-2xl font-black text-white">{howTo.name}</h2>
    <p className="mt-2 text-sm leading-6 text-slate-300">{howTo.description}</p>
    <ol className="mt-5 space-y-3">
      {howTo.steps.map((step, idx) => (
        <li key={step} className="flex gap-3 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-slate-200">
          <span className="font-mono text-xs font-black text-emerald-300 shrink-0 mt-0.5">
            {String(idx + 1).padStart(2, '0')}.
          </span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  </section>
);

export const PublicRouteFooter: React.FC = () => (
  <footer className="border-t border-white/10 bg-slate-950/80 py-12 text-slate-400">
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-white">Explore QuickKitAI &amp; Raja AI Systems</p>
          <nav aria-label="Public site directory" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs">
            {PUBLIC_SITEMAP_LINKS.map(link => (
              <Link key={link.to} to={link.to} className="text-slate-300 underline-offset-4 hover:text-amber-300 hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-white">Technical Standards &amp; Official Citations</p>
          <ul className="mt-4 space-y-2 text-xs">
            {AUTHORITATIVE_DOCS_LINKS.map(doc => (
              <li key={doc.href}>
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 underline-offset-4 hover:text-emerald-300 hover:underline"
                >
                  {doc.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500">
        <span>© 2026 Raja AI Systems (QuickKitAI) · India</span>
        <span>Last updated: 29 Nov 2026 · Authored by Prince (Raja)</span>
      </div>
    </div>
  </footer>
);
