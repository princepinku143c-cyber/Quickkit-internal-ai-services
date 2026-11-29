import React from 'react';
import { Link } from 'react-router-dom';
import { EditorialMetaBar, FAQItem, FAQSection, HowToData, HowToSection, PublicRouteFooter, SeoMeta } from '../SeoMeta';

const FAQS: FAQItem[] = [
  {
    question: 'What information should an AI lead qualification workflow collect?',
    answer: 'Start with the minimum information sales actually needs: preferred location or project, property type, budget range, purchase timeline, and whether the prospect would like a call or site visit. Explain why the information is requested and avoid collecting sensitive details that are not needed.'
  },
  {
    question: 'Can AI qualify property leads on WhatsApp?',
    answer: 'Yes, when an approved WhatsApp provider and the client account are configured. The workflow can ask qualifying questions, record the answers, and hand the conversation to a person. The channel connection, templates, message rules, and usage fees must be tested for each client.'
  },
  {
    question: 'Can AI automatically book a property site visit?',
    answer: 'A workflow can offer available slots and record a site visit when the calendar, project availability, and booking rules are connected. Before confirming, it should verify the slot and send the prospect an accurate confirmation. If the integration cannot confirm availability, route the request to a salesperson instead.'
  },
  {
    question: 'Does AI lead qualification guarantee more property sales?',
    answer: 'No. We do not guarantee rankings, citations, leads or revenue. It makes intake and follow-up more consistent, while outcomes depend on lead quality, project fit, pricing, inventory, team follow-through, and market conditions.'
  }
];

const GUIDE_HOWTO: HowToData = {
  name: 'How to Build a 6-Step Real Estate AI Lead Qualification Workflow',
  description: 'A practical six-step engineering blueprint for Indian builders and brokerages from enquiry capture to CRM recording.',
  steps: [
    'Capture the enquiry from an agreed website form or configured WhatsApp Business API channel.',
    'Clarify preferred location, BHK or property type, approximate budget range, and purchase timeline.',
    'Match answers against verified project inventory supplied by the business without inventing availability.',
    'Route high-intent or exception cases to the assigned salesperson with full conversation context attached.',
    'Follow up with relevant project details and offer a verified callback or site-visit slot.',
    'Record qualification outcome, next action, owner, and timestamps inside the connected CRM.',
  ],
};

export const RealEstateLeadQualificationGuide: React.FC = () => (
  <div className="min-h-screen bg-[#030712] text-slate-200">
    <SeoMeta
      title="Real Estate AI Lead Qualification | Raja AI Systems"
      description="Practical guide for Indian builders and brokerages on AI property lead qualification, WhatsApp follow-up, CRM handoff, and site-visit booking."
      keywords="AI lead qualification real estate India, property lead qualification, WhatsApp automation for builders, real estate CRM automation, site visit booking workflow"
      canonical="https://quickkitai.com/guides/real-estate-ai-lead-qualification"
      ogType="article"
      faq={FAQS}
      howTo={GUIDE_HOWTO}
      breadcrumbs={[
        { name: 'Home', url: 'https://quickkitai.com/' },
        { name: 'Knowledge Hub', url: 'https://quickkitai.com/blog' },
        { name: 'Lead Qualification Guide', url: 'https://quickkitai.com/guides/real-estate-ai-lead-qualification' },
      ]}
    />

    <header className="border-b border-white/10 bg-slate-950/80">
      <div className="mx-auto max-w-4xl px-6 py-14">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-400">Real Estate AI · India</p>
        <h1 className="mt-4 text-4xl font-black tracking-tight text-white md:text-5xl">AI Lead Qualification for Real Estate in India: A Practical Workflow</h1>
        <EditorialMetaBar className="mt-4" />
        <p className="mt-6 text-lg leading-8 text-slate-300">AI lead qualification should do more than reply quickly. It should collect the right property requirements, keep the conversation accurate, hand qualified enquiries to the sales team, and record what happened in the CRM.</p>
      </div>
    </header>

    <main className="mx-auto max-w-4xl px-6 py-12">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-400">
        <Link to="/" className="hover:text-white">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/services/real-estate" className="hover:text-white">Real Estate AI Automation</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">Lead Qualification Guide</span>
      </nav>

      <div className="mb-8 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] p-5">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">TL;DR — 6-Step Qualification Blueprint</p>
        <p className="mt-2 text-sm leading-6 text-slate-200">
          Capture enquiries from 1 verified source, ask 4–5 core questions (location, BHK/type, budget, timeline, visit preference), validate inventory before quoting availability, sync every answer to the CRM, and route exceptions to a human salesperson.
        </p>
      </div>

      <article className="space-y-5 leading-8 text-slate-300">
        <h2 className="pt-2 text-2xl font-bold text-white">What questions should your real estate AI ask first?</h2>
        <p>For a residential property enquiry, a useful first conversation captures preferred location or project, property type or BHK, approximate budget range, expected purchase timeline, and whether the buyer wants a callback or site visit. Keep the workflow concise so prospects complete qualification without drop-off.</p>

        <h2 className="pt-2 text-2xl font-bold text-white">How does the 6-step qualification process work?</h2>
        <HowToSection howTo={GUIDE_HOWTO} />

        <h2 className="pt-2 text-2xl font-bold text-white">Why must the CRM remain the source of truth?</h2>
        <p>A useful handoff preserves the original enquiry source, contact preference, qualification answers, conversation summary, assigned salesperson, next action, and appointment status. Confirm in staging that lead creation, duplicate checks, and human handoff write cleanly into the target CRM.</p>

        <h2 className="pt-2 text-2xl font-bold text-white">How should site-visit scheduling and data trust be handled?</h2>
        <p>Check project availability before confirming any site visit, and escalate unconfirmed slots to a salesperson. Collect only minimal data with clear purpose notices aligned with{' '}
          <a href="https://www.nist.gov/ai" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
            NIST AI risk management guidelines
          </a>{' '}
          and{' '}
          <a href="https://www.ftc.gov/business-guidance" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
            FTC truthful-claim standards
          </a>. We do not guarantee rankings, citations, leads or revenue; we guarantee the work, verified live with before-and-after reports.
        </p>

        <FAQSection items={FAQS} heading="Frequently asked questions" />

        <section className="mt-10 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
          <h2 className="text-xl font-bold text-white">Next step: map this to your sales process</h2>
          <p className="mt-3">Start with one lead source, one qualification script, one human handoff rule, and one CRM path. Verify the entire flow before expanding to more channels.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/services/real-estate" className="rounded-xl bg-emerald-500 px-5 py-3 font-bold text-slate-950">Explore Real Estate Automation</Link>
            <Link to="/contact" className="rounded-xl border border-white/15 px-5 py-3 font-bold text-white">Discuss a Workflow</Link>
          </div>
        </section>
      </article>
    </main>

    <PublicRouteFooter />
  </div>
);
