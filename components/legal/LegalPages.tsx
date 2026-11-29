import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Shield, Scale, ArrowLeft } from 'lucide-react';
import { EditorialMetaBar, FAQItem, FAQSection, HowToData, HowToSection, ProtectedEmail, PublicRouteFooter, SeoMeta } from '../SeoMeta';

type LegalRouteKey = 'about' | 'contact' | 'privacy' | 'terms';

const LEGAL_META: Record<
  LegalRouteKey,
  {
    title: string;
    description: string;
    keywords: string;
    canonical: string;
    label: string;
    faqs: FAQItem[];
    howTo?: HowToData;
  }
> = {
  about: {
    title: 'About Raja AI Systems | Managed AI India',
    description: 'About Raja AI Systems (QuickKitAI), led by Prince (Raja), building managed AI automation and AEO/GEO systems for Indian real estate teams.',
    keywords: 'Raja AI Systems, Prince Raja, QuickKitAI founder, managed AI agency India, real estate AI workforce',
    canonical: 'https://quickkitai.com/about',
    label: 'About Us',
    faqs: [
      {
        question: 'Who leads Raja AI Systems and QuickKitAI?',
        answer: 'Raja AI Systems (QuickKitAI) is founded and led by Prince (Raja), engineering managed AI agent workflows and AEO/GEO search visibility infrastructure for Indian businesses.',
      },
      {
        question: 'What industries do you focus on?',
        answer: 'Our primary specialization is Indian real estate builders, developers, and brokerages, with healthcare clinic administrative automation available as a secondary service.',
      },
      {
        question: 'How does AEO Tier 01 pay-after-result pricing work?',
        answer: 'Tier 01 costs ₹15,000 one-time with ₹0 advance until 15 December 2026 and is billed only after live verified Google Rich Results and crawler validation.',
      },
      {
        question: 'Do you guarantee search rankings or sales outcomes?',
        answer: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.',
      },
    ],
  },
  contact: {
    title: 'Contact Raja AI Systems | Start an AI Pilot',
    description: 'Contact Raja AI Systems via email or WhatsApp to schedule an AEO visibility audit or discuss a managed AI workflow pilot in India.',
    keywords: 'contact Raja AI Systems, QuickKitAI contact, AEO audit India, AI pilot enquiry',
    canonical: 'https://quickkitai.com/contact',
    label: 'Contact Us',
    howTo: {
      name: 'How to Start a Tier 01 AEO Audit or AI Workflow Pilot',
      description: 'Four simple steps to request a diagnostic audit and review live verification before any payment.',
      steps: [
        'Share your domain URL and business goals via email or our WhatsApp desk.',
        'Receive a baseline diagnostic audit covering TTFB speed, schema @graph, and llms.txt gaps.',
        'Approve the Tier 01 scope (₹15,000 one-time, ₹0 advance, valid through 15 December 2026).',
        'Review live before-and-after audit reports and settle Tier 01 only after verification passes.',
      ],
    },
    faqs: [
      {
        question: 'How can I reach Raja AI Systems for an AEO audit?',
        answer: 'Use the interactive email button on this page or message our WhatsApp desk directly with your website domain to request a baseline AEO audit.',
      },
      {
        question: 'Is there any upfront advance for AEO Tier 01?',
        answer: 'No. Tier 01 is ₹15,000 one-time, pay after live verified result (₹0 advance), valid through 15 December 2026.',
      },
      {
        question: 'Is the ₹20,000 Tier 02 setup fee waived if I start with Tier 01?',
        answer: 'Yes. Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly.',
      },
      {
        question: 'What happens after the 15 December 2026 deadline?',
        answer: 'After the deadline, regular pricing applies — ₹30,000 one-time for Tier 01 and ₹50,000/month for Tier 02. Clients who join by 15 December 2026 keep their discounted price locked.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy | Raja AI Systems QuickKitAI',
    description: 'Privacy Policy for Raja AI Systems and QuickKitAI detailing data collection, safeguards, third-party API handling, and removal requests.',
    keywords: 'Raja AI Systems privacy policy, QuickKitAI privacy, AI workflow data protection India',
    canonical: 'https://quickkitai.com/privacy',
    label: 'Privacy Policy',
    faqs: [
      {
        question: 'What customer data does Raja AI Systems collect?',
        answer: 'We collect only contact details, project requirements, and operational information explicitly supplied to configure and support approved client workflows.',
      },
      {
        question: 'Does Raja AI Systems sell customer or lead data?',
        answer: 'No. We never sell customer or buyer lead data to third parties.',
      },
      {
        question: 'How are third-party AI and WhatsApp APIs governed?',
        answer: 'When clients connect external AI models, CRMs, or messaging APIs, data flows only through authorized accounts under those providers’ documented privacy controls.',
      },
      {
        question: 'How do I request data deletion or privacy support?',
        answer: 'Use the email button in the Privacy Policy or Contact section on this page to submit a removal request to our team.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service | Raja AI Systems India',
    description: 'Terms of Service for Raja AI Systems covering setup scope, managed retainer terms, third-party API usage, customer duties, and IP ownership.',
    keywords: 'Raja AI Systems terms of service, QuickKitAI terms, AI automation SLA India',
    canonical: 'https://quickkitai.com/terms',
    label: 'Terms of Service',
    faqs: [
      {
        question: 'What are the payment terms for AEO Tier 01 and Tier 02?',
        answer: 'Tier 01 is ₹15,000 one-time pay after live verified result (₹0 advance). For Tier 02 (₹25,000/month), Month 1 is paid after live report delivery and Month 2+ is start-of-month advance with zero lock-in.',
      },
      {
        question: 'How does the 15 December 2026 price lock work?',
        answer: 'Join by 15 December 2026 and your discounted price stays locked — no future price hike for you. After the deadline, regular pricing applies — ₹30,000 one-time for Tier 01 and ₹50,000/month for Tier 02.',
      },
      {
        question: 'Who owns client lead data after onboarding?',
        answer: 'Client lead and customer data belongs strictly to the client, while Raja AI Systems retains rights to reusable automation templates and architecture.',
      },
      {
        question: 'Are rankings, citations, or sales guaranteed in the Terms?',
        answer: 'No. We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.',
      },
    ],
  },
};

export const LegalPages = () => {
  const location = useLocation();
  const slug = location.pathname.split('/').filter(Boolean).pop() || 'about';
  const activeKey: LegalRouteKey =
    slug === 'contact' || slug === 'privacy' || slug === 'terms' ? slug : 'about';
  const meta = LEGAL_META[activeKey];

  useEffect(() => {
    document.getElementById(activeKey)?.scrollIntoView({ behavior: 'smooth' });
  }, [activeKey]);

  const headingClass = 'text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none';

  return (
    <div className="min-h-screen bg-[#030712] text-slate-300 font-sans">
      <SeoMeta
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        canonical={meta.canonical}
        ogType="article"
        faq={meta.faqs}
        howTo={meta.howTo}
        breadcrumbs={[
          { name: 'Home', url: 'https://quickkitai.com/' },
          { name: meta.label, url: meta.canonical },
        ]}
      />

      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#030712]/90 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-white font-black uppercase tracking-tighter hover:text-blue-400 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Studio
          </Link>
          <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest text-slate-500">
            <Link to="/about" className={activeKey === 'about' ? 'text-white' : 'hover:text-white transition-colors'}>About</Link>
            <Link to="/contact" className={activeKey === 'contact' ? 'text-white' : 'hover:text-white transition-colors'}>Contact</Link>
            <Link to="/privacy" className={activeKey === 'privacy' ? 'text-white' : 'hover:text-white transition-colors'}>Privacy</Link>
            <Link to="/terms" className={activeKey === 'terms' ? 'text-white' : 'hover:text-white transition-colors'}>Terms</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-32 px-6 space-y-24">
        <EditorialMetaBar />

        <section id="about" className="space-y-8">
          <div className="flex items-center gap-4 text-emerald-500"><Shield className="w-8 h-8" /><span className="text-xs font-black uppercase tracking-[0.3em]">Company</span></div>
          {activeKey === 'about' ? <h1 className={headingClass}>About Us</h1> : <h2 className={headingClass}>About Us</h2>}
          <div className="space-y-6 leading-relaxed text-lg pt-4">
            <p>Raja AI Systems (QuickKitAI), founded and led by Prince (Raja), builds, deploys, operates and maintains managed AI workforce systems and AEO/GEO visibility infrastructure for Indian real estate and healthcare workflows.</p>
            <p>AEO Tier 01 is ₹15,000 one-time, pay after live verified result (₹0 advance). Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly. We do not guarantee rankings, citations, leads or revenue; we guarantee the work, verified live with before-and-after reports.</p>
          </div>
        </section>

        <section id="contact" className="space-y-8">
          <div className="flex items-center gap-4 text-purple-500 mb-2"><Shield className="w-8 h-8" /><span className="text-xs font-black uppercase tracking-[0.3em]">Get In Touch</span></div>
          {activeKey === 'contact' ? <h1 className={headingClass}>Contact Us</h1> : <h2 className={headingClass}>Contact Us</h2>}
          <div className="space-y-4 leading-relaxed text-lg pt-4">
            <p>Have a question, sales enquiry, AEO audit request, or support request? Contact our team directly:</p>
            <p className="text-slate-400">
              <strong className="text-white">Email:</strong> <ProtectedEmail />
            </p>
            <p className="text-slate-400"><strong className="text-white">Explore AEO Plans:</strong> <Link to="/ai-visibility" className="text-amber-300 underline">View Tier 01 &amp; Tier 02 pricing (Valid through 15 December 2026)</Link></p>
          </div>
          {meta.howTo && activeKey === 'contact' && <HowToSection howTo={meta.howTo} />}
        </section>

        <section id="privacy" className="space-y-8">
          <div className="flex items-center gap-4 text-blue-500 mb-2"><Shield className="w-8 h-8" /><span className="text-xs font-black uppercase tracking-[0.3em]">Privacy</span></div>
          {activeKey === 'privacy' ? <h1 className={headingClass}>QuickKitAI Privacy Policy for Client &amp; Lead Data</h1> : <h2 className={headingClass}>QuickKitAI Privacy Policy for Client &amp; Lead Data</h2>}
          <div className="space-y-6 leading-relaxed text-lg">
            <p>Raja AI Systems collects only information reasonably required to provide, configure and support its services, such as contact details, business requirements and information explicitly supplied for connected workflows.</p>
            <p>We use appropriate technical and organizational safeguards to protect customer information. We do not sell customer data.</p>
            <p>When customers connect third-party services, data may also be processed under those providers' own terms and privacy policies. Customers remain responsible for granting only the permissions required for their configured workflows, aligned with <a href="https://www.nist.gov/ai" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">NIST AI governance standards</a> and <a href="https://www.ftc.gov/business-guidance" target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline">FTC privacy guidance</a>.</p>
            <p>For privacy or data-removal requests, contact <ProtectedEmail className="text-blue-400 underline underline-offset-4" />.</p>
          </div>
        </section>

        <section id="terms" className="space-y-8">
          <div className="flex items-center gap-4 text-indigo-500 mb-2"><Scale className="w-8 h-8" /><span className="text-xs font-black uppercase tracking-[0.3em]">Service Terms</span></div>
          {activeKey === 'terms' ? <h1 className={headingClass}>Terms of Service</h1> : <h2 className={headingClass}>Terms of Service</h2>}
          <div className="space-y-8 leading-relaxed text-lg pt-4">
            <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-[2rem] space-y-7">
              <div><h3 className="text-white font-bold uppercase mb-2">01. AEO &amp; Workforce Setup Scope</h3><p className="text-sm text-slate-400">50% off for a limited period — Tier 01 ₹15,000 instead of ₹30,000, Tier 02 ₹25,000/month instead of ₹50,000/month. Join by 15 December 2026 and your discounted price stays locked — no future price hike for you. After the deadline, regular pricing applies — ₹30,000 one-time for Tier 01 and ₹50,000/month for Tier 02. Setup ₹20,000 waived for Tier 01 clients — setup is already done in Tier 01. Setup applies only if you join Tier 02 directly. Workforce pilot offer is ₹35,000 setup + ₹1,20,000/month.</p></div>
              <div><h3 className="text-white font-bold uppercase mb-2">02. Managed Operation &amp; Billing</h3><p className="text-sm text-slate-400">For AEO Tier 02, the first month is paid after live report delivery and Month 2+ is billed in start-of-month advance with zero lock-in and customizable scope. We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.</p></div>
              <div><h3 className="text-white font-bold uppercase mb-2">03. AI &amp; API Usage</h3><p className="text-sm text-slate-400">AI model usage and third-party API charges are separate from setup and maintenance and depend on actual usage and connected providers.</p></div>
              <div><h3 className="text-white font-bold uppercase mb-2">04. Payments</h3><p className="text-sm text-slate-400">Payment method and activation are controlled by the commercial agreement and the confirmed payment process used for the pilot.</p></div>
              <div><h3 className="text-white font-bold uppercase mb-2">05. Third-Party Services</h3><p className="text-sm text-slate-400">Availability and pricing of external services, models, WhatsApp providers, voice providers, CRMs and APIs are controlled by their respective providers and are outside Raja AI Systems's direct control.</p></div>
              <div><h3 className="text-white font-bold uppercase mb-2">06. Customer Responsibility</h3><p className="text-sm text-slate-400">Customers are responsible for providing accurate business requirements, approving automated actions, maintaining authorized accounts and ensuring their workflows comply with applicable laws and third-party platform rules.</p></div>
              <div><h3 className="text-white font-bold uppercase mb-2">07. Intellectual Property</h3><p className="text-sm text-slate-400">Client lead and customer data belongs to the client, while Raja AI Systems retains proprietary rights to reusable AI workflows, prompt architecture, backend server configuration and underlying templates. Exact rights are governed by the signed agreement.</p></div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-base font-black text-white">What happens when you contact us?</h2>
            <p className="mt-2 text-xs leading-6 text-slate-300">
              We run a baseline check on your site’s TTFB speed, schema @graph, and crawler files before scoping any Tier 01 work—with zero upfront advance required.
            </p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-base font-black text-white">How are service terms verified?</h2>
            <p className="mt-2 text-xs leading-6 text-slate-300">
              Deliverables are verified live against DeepSEOAnalysis, WebCrawler Pro, and Google Rich Results Test before Tier 01 invoicing.
            </p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-base font-black text-white">Why is our offer capped at 15 December 2026?</h2>
            <p className="mt-2 text-xs leading-6 text-slate-300">
              The 50% pilot discount rewards early adopters through 15 December 2026, keeping their discounted price locked without future price hikes.
            </p>
          </article>
        </section>

        <FAQSection items={meta.faqs} heading={`Frequently asked questions — ${meta.label}`} />
      </main>

      <PublicRouteFooter />
    </div>
  );
};
