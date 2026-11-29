import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { EditorialMetaBar, FAQItem, FAQSection, HowToData, HowToSection, PublicRouteFooter, SeoMeta } from './SeoMeta';
import { Zap, CheckCircle2, ArrowRight, Bot, MessageCircle, CalendarCheck, UserCheck, RefreshCw, ShieldCheck } from 'lucide-react';

interface NicheDetails {
  title: string;
  seoTitle: string;
  sub: string;
  description: string;
  seoDescription: string;
  keywords: string;
  features: string[];
  faqs: FAQItem[];
  howTo: HowToData;
}

const NICHE_DATA: Record<string, NicheDetails> = {
  'real-estate': {
    title: 'Raja AI Systems — Autonomous AI Workforce for Luxury Real Estate in India',
    seoTitle: 'Real Estate AI Agents India | Raja AI Systems',
    sub: 'Turn property enquiries into qualified conversations, follow-ups and site visits with managed AI agents built for builders, developers and brokerages.',
    description: 'Raja AI Systems helps Indian real estate teams automate property lead qualification, WhatsApp follow-ups, site-visit coordination and CRM workflows. Healthcare automation is available as a secondary service; integrations are configured and verified per deployment.',
    seoDescription: 'Managed AI workforce for Indian real estate: property lead qualification, WhatsApp follow-ups, site-visit scheduling, and CRM workflow sync.',
    keywords: 'real estate AI automation agency India, real estate AI agents India, AI for real estate India, property lead generation AI, real estate lead qualification AI, WhatsApp AI for real estate, real estate WhatsApp automation, AI calling for real estate, real estate CRM automation, property enquiry automation, site visit booking automation, builder AI automation, broker AI automation, real estate sales automation India, AI workforce for real estate, managed AI agents real estate',
    features: [
      'Capture property enquiries from website, ads and WhatsApp',
      'Qualify budget, location, property type, timeline and buying intent',
      'Automate WhatsApp replies, reminders and long-tail follow-ups',
      'WhatsApp voice-note + text workflows for qualification and appointment handling',
      'Book site visits and sales appointments automatically',
      'Sync qualified lead context and activity into the configured CRM workflow',
    ],
    howTo: {
      name: 'How to Deploy a Real Estate AI Qualification & CRM Workflow',
      description: 'Four verified stages to take a builder or brokerage from raw property enquiries to CRM-synced site-visit handoffs.',
      steps: [
        'Connect website forms or approved WhatsApp Business API channels to capture incoming buyer enquiries.',
        'Run structured qualification for preferred project, BHK/type, budget range, timeline, and visit preference.',
        'Sync validated lead answers and transcript summaries into Odoo or the configured sales CRM.',
        'Confirm site-visit slots with human salesperson approval and log attendance metrics against baseline.',
      ],
    },
    faqs: [
      {
        question: 'What does a managed real estate AI workforce automate?',
        answer: 'It automates initial property enquiry capture, budget and BHK qualification, WhatsApp text and voice-note follow-ups, dormant database reactivation, and CRM-synced site-visit scheduling with human escalation rules.',
      },
      {
        question: 'Can the AI workforce connect to our existing CRM and WhatsApp account?',
        answer: 'Yes. The backend supports Odoo CRM synchronization natively and custom webhooks or WhatsApp Business API providers configured and tested per client deployment during onboarding.',
      },
      {
        question: 'How does pricing work for the 5-agent workforce vs AEO visibility?',
        answer: 'AEO Tier 01 technical visibility is ₹15,000 one-time pay after live verified result (₹0 advance). The full 5-agent managed workforce pilot is ₹35,000 setup + ₹1,20,000/month until 15 December 2026.',
      },
      {
        question: 'Do you guarantee a fixed number of site visits or property sales?',
        answer: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports, and track site visits transparently as measured pilot targets.',
      },
    ],
  },
  'e-commerce': {
    title: 'AI Agents for E-Commerce in India',
    seoTitle: 'E-Commerce AI Agents India | Raja AI Systems',
    sub: 'Automate customer support, order questions, product discovery and repetitive commerce workflows.',
    description: 'Managed AI agents for Indian e-commerce businesses covering customer support, product questions, order workflows and business automation.',
    seoDescription: 'Managed AI agents for Indian e-commerce teams covering customer support, product questions, order follow-ups, and CRM workflow automation.',
    keywords: 'ecommerce AI agents India, ecommerce AI automation India, AI customer support ecommerce, ecommerce workflow automation',
    features: [
      'Product and order question handling',
      'Customer support automation',
      'Lead and customer follow-up workflows',
      'CRM and business system integrations',
    ],
    howTo: {
      name: 'How E-Commerce AI Support Workflows Are Deployed',
      description: 'Connect store catalogs, automate routine order answers, and escalate edge cases to human agents.',
      steps: [
        'Index verified product catalog, shipping rules, and return policies.',
        'Configure WhatsApp and web chat intake for order status and sizing questions.',
        'Route refund exceptions and VIP requests directly to human support staff.',
        'Measure resolution accuracy and response time in weekly operational logs.',
      ],
    },
    faqs: [
      {
        question: 'What e-commerce queries can managed AI agents handle?',
        answer: 'Agents handle pre-purchase product comparisons, sizing questions, order-status lookups, and post-delivery feedback when connected to approved store APIs.',
      },
      {
        question: 'How are refunds and angry customers handled?',
        answer: 'Exception rules immediately pause automated replies and escalate sensitive refund or complaint tickets to your human support desk.',
      },
      {
        question: 'Can we improve AI search visibility for our D2C catalog?',
        answer: 'Yes. Pair store automation with AEO Tier 01 (₹15,000 one-time, pay after live verified result) to structure product schema and llms.txt manifests.',
      },
      {
        question: 'Do you guarantee higher store conversion rates?',
        answer: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.',
      },
    ],
  },
  'healthcare': {
    title: 'AI Agents for Healthcare Clinics in India',
    seoTitle: 'Healthcare Clinic AI Agents India | Raja AI Systems',
    sub: 'Automate approved administrative workflows such as enquiries, intake and appointment coordination.',
    description: 'Managed AI automation for Indian healthcare businesses focused on approved administrative workflows, patient enquiries, intake and appointment coordination.',
    seoDescription: 'Managed AI automation for Indian healthcare clinics covering patient enquiries, structured intake, appointment coordination, and CRM sync.',
    keywords: 'healthcare AI agents India, clinic AI automation India, appointment automation India, healthcare workflow automation',
    features: [
      'Administrative enquiry handling',
      'Structured intake workflows',
      'Appointment coordination',
      'CRM and approved system integrations',
    ],
    howTo: {
      name: 'How Clinic Administrative Intake & Scheduling Automation Works',
      description: 'Safely automate clinic reception questions and appointment booking without offering clinical advice.',
      steps: [
        'Define clinic-approved administrative scripts covering hours, locations, and consultation fees.',
        'Capture patient name, preferred doctor/specialty, and slot preference via WhatsApp or web intake.',
        'Verify doctor slot availability and send confirmed appointment reminders.',
        'Route any clinical or urgent symptom question immediately to qualified medical staff.',
      ],
    },
    faqs: [
      {
        question: 'Do clinic AI agents give medical or diagnostic advice?',
        answer: 'No. Workflows are strictly restricted to approved administrative tasks such as clinic hours, intake forms, and appointment coordination, escalating medical queries immediately to staff.',
      },
      {
        question: 'How is patient intake information protected?',
        answer: 'Intake collects only minimal scheduling details with explicit consent, following documented data-minimization and privacy controls.',
      },
      {
        question: 'Can clinics pair patient intake with AEO visibility?',
        answer: 'Yes. Our AEO Tier 01 package (₹15,000 one-time, ₹0 advance, pay after live verified result) fixes clinic MedicalBusiness and FAQPage schema for accurate AI search discovery.',
      },
      {
        question: 'Do you guarantee patient booking volumes?',
        answer: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.',
      },
    ],
  },
  'agency': {
    title: 'AI Agents for Digital Agencies in India',
    seoTitle: 'Digital Agency AI Agents India | Raja AI Systems',
    sub: 'Automate lead intake, client onboarding, proposals and repetitive agency operations.',
    description: 'Managed AI agents for Indian digital and creative agencies covering lead qualification, onboarding, proposals, client communication and workflow automation.',
    seoDescription: 'Managed AI agents for Indian digital agencies automating lead intake, client onboarding, proposals, follow-ups, and CRM project workflows.',
    keywords: 'agency AI agents India, digital agency AI automation, client onboarding AI, agency workflow automation India',
    features: [
      'Lead qualification and intake',
      'Client onboarding automation',
      'Proposal and follow-up workflows',
      'CRM and project workflow automation',
    ],
    howTo: {
      name: 'How Digital Agencies Automate Client Intake & Onboarding',
      description: 'Standardize prospect qualification, brief collection, and CRM task creation in four steps.',
      steps: [
        'Capture inbound prospect briefs with budget, timeline, and service scope fields.',
        'Score enquiries automatically and send calendar links to qualified retainers.',
        'Trigger structured onboarding checklists and asset requests upon sign-off.',
        'Log every client touchpoint cleanly in your agency CRM.',
      ],
    },
    faqs: [
      {
        question: 'What repetitive tasks can AI agents automate for agencies?',
        answer: 'Agencies use workflows for inbound brief qualification, discovery call scheduling, onboarding document collection, and dormant prospect follow-up.',
      },
      {
        question: 'Can agencies white-label or partner on AEO Tier 01?',
        answer: 'Yes. Agencies can engage our AEO Tier 01 technical fix (₹15,000 one-time pay after live verified result) to validate schema and crawler readiness for client domains.',
      },
      {
        question: 'Does this replace account managers?',
        answer: 'No. It removes repetitive intake and status chasing so human account managers focus on strategy and creative delivery.',
      },
      {
        question: 'Are rankings or client revenue guaranteed?',
        answer: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.',
      },
    ],
  },
  'travel': {
    title: 'AI Agents for Travel Agencies in India',
    seoTitle: 'Travel Agency AI Agents India | Raja AI Systems',
    sub: 'Capture travel requirements, answer routine enquiries and automate approved follow-up workflows.',
    description: 'Managed AI automation for Indian travel businesses covering enquiry intake, itinerary workflows, customer support and follow-up automation.',
    seoDescription: 'Managed AI automation for Indian travel agencies handling destination enquiries, itinerary workflows, customer support, and CRM follow-ups.',
    keywords: 'travel AI agents India, travel agency AI automation, itinerary AI India, travel CRM automation',
    features: [
      'Destination and budget requirement capture',
      'Travel enquiry automation',
      'Itinerary workflow assistance',
      'CRM and follow-up automation',
    ],
    howTo: {
      name: 'How Travel Agencies Automate Trip Enquiry Qualification',
      description: 'Capture travel dates, group size, and budget before routing bespoke itineraries to travel consultants.',
      steps: [
        'Receive trip enquiries from website forms or WhatsApp campaigns.',
        'Collect destination, dates, passenger count, and budget range conversationally.',
        'Sync structured trip briefs into the consultant CRM queue.',
        'Send timely reminder follow-ups with human consultant handoff.',
      ],
    },
    faqs: [
      {
        question: 'What details can a travel AI workflow capture first?',
        answer: 'It captures destination preferences, travel dates, number of adults/children, departure city, and approximate package budget before human consultant handoff.',
      },
      {
        question: 'Does the AI invent flight prices or hotel availability?',
        answer: 'No. Pricing and live inventory are drawn strictly from approved feeds or deferred to a human travel specialist for verified quotes.',
      },
      {
        question: 'Can travel websites improve visibility on ChatGPT and Perplexity?',
        answer: 'Yes. Our AEO Tier 01 package (₹15,000 one-time, pay after live verified result) builds clean itinerary schema and llms.txt files.',
      },
      {
        question: 'Are booking volumes guaranteed?',
        answer: 'We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.',
      },
    ],
  },
};

const REAL_ESTATE_WORKFLOWS = [
  { icon: MessageCircle, title: 'WhatsApp Lead Qualification', text: 'Responds in WhatsApp voice note + text, qualifies intent and moves the prospect toward an appointment.' },
  { icon: UserCheck, title: 'Apify Prospecting + Competitor Intelligence', text: 'Builds targeted prospect lists and competitive intelligence from approved public business/ad signals.' },
  { icon: CalendarCheck, title: 'CRM Sentinel + No-Show Guard', text: 'Locks appointment context, sends the pre-visit location reminder and supports the no-show protection workflow.' },
  { icon: RefreshCw, title: 'Dead Lead Reviver', text: 'Re-engages dormant databases with short conversational hooks and routes responses back into the sales workflow.' },
  { icon: ShieldCheck, title: 'Reputation + Local SEO Sentinel', text: 'Routes positive feedback toward reviews and unhappy feedback toward a private escalation path while supporting local/AI-search visibility work.' },
];

export const PublicNichePage: React.FC = () => {
  const { niche } = useParams<{ niche: string }>();
  if (!niche || !NICHE_DATA[niche]) return <Navigate to="/services/real-estate" replace />;
  const data = NICHE_DATA[niche];
  const isRealEstate = niche === 'real-estate';
  const isHealthcare = niche === 'healthcare';
  const canonicalUrl = `https://quickkitai.com/services/${niche}`;

  const schemaObj = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.seoTitle,
    description: data.seoDescription,
    provider: { '@type': 'Organization', '@id': 'https://quickkitai.com/#organization', name: 'Raja AI Systems', url: 'https://quickkitai.com' },
    areaServed: { '@type': 'Country', name: 'India' },
    serviceType: isRealEstate ? 'Real estate AI automation and managed AI agents' : 'AI automation and managed AI agent deployment',
  };

  return (
    <div className="bg-[#030712] min-h-screen text-slate-300 font-sans flex flex-col">
      <SeoMeta
        title={data.seoTitle}
        description={data.seoDescription}
        keywords={data.keywords}
        canonical={canonicalUrl}
        schemaObj={schemaObj}
        faq={data.faqs}
        howTo={data.howTo}
        breadcrumbs={[
          { name: 'Home', url: 'https://quickkitai.com/' },
          { name: 'Services', url: 'https://quickkitai.com/services/real-estate' },
          { name: data.seoTitle.split('|')[0].trim(), url: canonicalUrl },
        ]}
      />
      <header className="border-b border-slate-800/60 sticky top-0 z-50 backdrop-blur-md bg-[#030712]/80">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <Zap className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-white text-lg">Raja AI Systems</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/ai-visibility" className="hidden sm:inline-block text-xs font-bold text-amber-300 hover:text-amber-200">
              AEO Services
            </Link>
            <Link to="/contact" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-black uppercase tracking-widest">
              Get the 5-Agent Live Demo
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16 md:py-24 flex-1">
        <div className="text-center">
          <span className="px-4 py-1.5 bg-purple-500/10 border border-purple-500/20 rounded-full text-[10px] font-black text-purple-400 uppercase tracking-widest inline-flex items-center gap-2">
            <Bot className="w-3.5 h-3.5" /> {isRealEstate ? 'Real Estate AI Automation · India' : 'India Business AI'}
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight max-w-5xl mx-auto leading-tight mt-8">{data.title}</h1>
          <EditorialMetaBar className="mt-5 justify-center" />
          <p className="text-base md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">{data.sub}</p>
          <div className="mt-8 max-w-3xl mx-auto rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-5 text-left">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">TL;DR — Scope &amp; Verification</p>
            <p className="mt-2 text-sm leading-6 text-slate-200">
              {data.seoDescription} All channel connections are staged and verified per deployment. We do not guarantee rankings, citations, leads or revenue; we guarantee the work, verified live with before-and-after reports.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-9">
            <Link to="/ai-visibility" className="py-4 px-8 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2">
              View AEO Plans (₹15,000) <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/918260485230?text=Hi%2C%20I%20want%20to%20automate%20my%20workflow%20with%20AI."
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 px-8 border border-emerald-500/30 bg-emerald-500/5 text-emerald-300 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" /> Automate WhatsApp Follow-ups
            </a>
          </div>
        </div>

        <section className="mt-16 grid gap-5 md:grid-cols-3 text-left">
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-lg font-black text-white">What problems does this workflow solve?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Manual enquiry follow-up causes slow response times, missed buyer context, and inconsistent CRM records. Managed AI automation captures enquiries, asks structured qualification questions, and hands clean summaries to your team.
            </p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-lg font-black text-white">How are integrations verified before launch?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Each WhatsApp, calendar, and CRM path is tested in staging with real payload checks before live handover, aligning with{' '}
              <a href="https://www.nist.gov/ai" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
                NIST AI risk standards
              </a>{' '}
              and{' '}
              {isHealthcare ? (
                <a href="https://www.who.int/" target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline">
                  World Health Organization digital health guidance
                </a>
              ) : (
                <a href="https://digital.gov/" target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline">
                  Digital.gov service standards
                </a>
              )}.
            </p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="text-lg font-black text-white">How much does onboarding cost until 15 December 2026?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              AEO Tier 01 is ₹15,000 one-time pay after live verified result (₹0 advance), and Tier 02 setup ₹20,000 is waived for Tier 01 clients. Join by 15 December 2026 to lock the 50% introductory rate.
            </p>
          </article>
        </section>

        {isRealEstate && (
          <>
            <section className="mt-16 grid md:grid-cols-3 gap-5">
              {REAL_ESTATE_WORKFLOWS.map(({ icon: Icon, title, text }) => (
                <article key={title} className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
                  <Icon className="w-6 h-6 text-blue-400 mb-4" />
                  <h2 className="text-lg font-black text-white mb-2">{title}</h2>
                  <p className="text-sm text-slate-400 leading-relaxed">{text}</p>
                </article>
              ))}
            </section>
            <section className="mt-16 max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-black text-white text-center">What can your real estate AI workforce handle?</h2>
              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                {data.features.map((feature) => (
                  <div key={feature} className="p-5 bg-slate-900/40 border border-slate-800 rounded-2xl flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span className="text-sm text-slate-300 font-semibold">{feature}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <h2 className="text-xl md:text-2xl font-black text-white">How should Indian builders structure AI lead qualification?</h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">
                Learn how to structure property enquiries, qualification questions, CRM handoff, and site-visit booking without promising unverified integrations or results.
              </p>
              <Link to="/guides/real-estate-ai-lead-qualification" className="inline-flex mt-5 rounded-xl border border-emerald-500/30 px-5 py-3 text-sm font-bold text-emerald-300 hover:bg-emerald-500/10">
                Read the practical guide <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </section>
          </>
        )}

        {!isRealEstate && (
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto mt-14 text-left">
            {data.features.map((feature) => (
              <div key={feature} className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl flex gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                <span className="text-sm text-slate-300 font-semibold">{feature}</span>
              </div>
            ))}
          </div>
        )}

        <HowToSection howTo={data.howTo} />

        <FAQSection items={data.faqs} heading="Frequently asked questions" />

        <section className="mt-14 rounded-3xl border border-blue-500/20 bg-blue-500/5 p-8 md:p-12 text-center">
          <h2 className="text-3xl font-black text-white">Stop losing enquiries after the first touchpoint.</h2>
          <p className="max-w-2xl mx-auto mt-4 text-slate-400">
            Raja AI Systems configures managed workflows around your lead source, WhatsApp, sales process and CRM, with transparent pilot verification and zero ranking guarantees.
          </p>
          <Link to="/live-demo" className="inline-flex mt-7 py-4 px-8 bg-white text-slate-950 rounded-2xl text-xs font-black uppercase tracking-widest">
            View Live Workflow Demo
          </Link>
        </section>
      </main>
      <PublicRouteFooter />
    </div>
  );
};
