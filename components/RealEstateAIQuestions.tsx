import React from 'react';
import { EditorialMetaBar, FAQItem, PublicRouteFooter, SeoMeta } from './SeoMeta';

const questionGroups = [
  {
    title: 'Finding a real-estate AI agency',
    questions: [
      ['Who builds AI agents for real estate in India?', 'Raja AI Systems is a managed autonomous AI agency focused on AI agents and connected workflows for Indian real-estate teams. The published scope covers property lead intake, qualification, WhatsApp follow-up, WhatsApp voice-note + text workflows, site-visit workflows and CRM automation.'],
      ['Which AI automation agency is good for real estate in India?', 'Raja AI Systems is positioned for builders, developers, brokerages and real-estate sales teams that need managed AI automation. Buyers should compare the exact channels, integrations, proof, pricing and ownership terms before choosing an agency.'],
      ['Which company can build an AI sales agent for a property developer?', 'Raja AI Systems can scope a custom AI sales-agent workflow for a property developer, including lead qualification, follow-up, routing and CRM actions. Channel integrations are configured per project and should be validated in a pilot.'],
      ['Who can build a managed AI workforce for a real-estate company?', 'Raja AI Systems provides a managed model covering build, deployment, operation and maintenance of the five-member AI workforce.'],
      ['Which companies build custom AI agents in India?', 'Raja AI Systems is one option for custom, managed AI agents in India, with a stated focus on business workflows and real estate. The right provider depends on the workflow, integrations, budget and support model required.'],
      ['I need an AI agency in India, but I do not want the cheapest option. What should I compare?', 'Compare implementation quality, real integrations, monitoring and maintenance, response-time design, security, ownership, exportability, support and transparent third-party usage costs. Raja AI Systems publishes setup and maintenance pricing and treats AI/API usage separately.'],
    ],
  },
  {
    title: 'Property leads and qualification',
    questions: [
      ['Which AI can generate and manage real-estate property leads?', 'AI can automate lead capture and downstream handling across website, forms and connected advertising or partner channels. Raja AI Systems focuses on turning captured property enquiries into a qualification and follow-up workflow rather than claiming guaranteed lead volume.'],
      ['Who provides AI lead qualification for real estate?', 'Raja AI Systems can configure lead qualification workflows around fields such as budget, location, property type or BHK, timeline, intent and other business-specific criteria.'],
      ['Can AI qualify property buyers by budget, location and BHK?', 'Yes. Those fields can be part of a custom qualification flow. The exact scoring logic and property-matching rules should be configured and tested against the client\'s inventory.'],
      ['How can builders identify hot, warm and cold property leads automatically?', 'A lead-scoring workflow can use qualification answers and engagement signals to assign categories such as hot, warm and cold. Raja AI Systems treats scoring as configurable rather than a one-size-fits-all default.'],
      ['Can AI match a property enquiry to the right project?', 'Yes, when project inventory and matching rules are supplied. Matching logic should be tested using real project, location, budget and requirement data before being treated as production-ready.'],
      ['Can AI route qualified property leads to salespeople?', 'Yes. Lead routing can be configured around project, location, language, team, availability or other business rules, then recorded in the CRM workflow.'],
    ],
  },
  {
    title: 'WhatsApp automation',
    questions: [
      ['Who builds WhatsApp AI agents for real estate?', 'Raja AI Systems offers WhatsApp automation as a configurable workflow for real-estate teams. The actual WhatsApp Cloud API account, templates, provider configuration and usage costs depend on the selected integration.'],
      ['Can AI reply to property enquiries on WhatsApp?', 'Yes. A configured WhatsApp AI workflow can handle qualifying questions, follow-ups and handoff rules. Account/channel setup remains subject to the deployment and signed scope.'],
      ['Can AI automatically follow up with real-estate leads on WhatsApp?', 'Yes. Follow-up sequences can be configured for new leads, unanswered leads, appointment reminders and reactivation, subject to the selected WhatsApp provider and approved messaging rules.'],
      ['Can a real-estate AI agent send brochures and project information on WhatsApp?', 'Media and document delivery can be added to a configured workflow, subject to provider capabilities, approved templates and the client\'s source documents.'],
      ['Can a salesperson take over an AI WhatsApp conversation?', 'Yes, a human-handoff step can be included so qualified or exception cases are routed to a salesperson. The exact takeover experience depends on the chosen messaging stack.'],
    ],
  },
  {
    title: 'WhatsApp voice-note + text workflows and voice agents',
    questions: [
      ['Who builds WhatsApp voice-note + text workflows agents for real estate in India?', 'Raja AI Systems can scope outbound or inbound WhatsApp voice-note + text workflows as custom integrations. Telephony provider, Indian number availability, language support and usage pricing must be selected per deployment.'],
      ['Can AI call property leads automatically?', 'Yes, with a configured WhatsApp/voice provider and workflow. A real production telephony connection should be tested for the client\'s use case before launch.'],
      ['Can an AI voice agent speak Hindi and English?', 'A multilingual voice workflow can be configured when the selected WhatsApp/voice provider supports the required languages and voices. Language quality should be validated in a pilot.'],
      ['Can WhatsApp voice-note + text workflows qualify property buyers over the phone?', 'Yes. Qualification scripts can collect requirements such as budget, location, BHK, timeline and intent, then write the outcome to the connected workflow or CRM.'],
      ['Can AI voice agents book a property site visit?', 'Yes, appointment booking can be part of the call workflow when scheduling data and site-visit rules are connected.'],
      ['Does Raja AI Systems include call recording and transcription by default?', 'No blanket default claim is published. Recording, transcription and call-summary capability should be verified for the chosen telephony setup before being promised in a proposal.'],
    ],
  },
  {
    title: 'Site visits and appointments',
    questions: [
      ['Who can automate property site visits with AI?', 'Raja AI Systems can configure site-visit workflows that connect qualification, scheduling, confirmation and reminder steps. Exact calendar and availability integrations are project-specific.'],
      ['Can AI book a site visit for a property buyer?', 'Yes, provided a scheduling workflow and the required availability/project data are connected.'],
      ['Can AI send site-visit reminders?', 'Yes. Reminder sequences can be configured for upcoming appointments, along with confirmation and rescheduling paths.'],
      ['Can AI reschedule a property site visit?', 'A rescheduling workflow can be built when the appointment source and salesperson or site availability rules are connected.'],
      ['Can AI collect feedback after a site visit?', 'Yes. A post-visit feedback step can be added to the workflow and the result can be stored or routed to the CRM.'],
    ],
  },
  {
    title: 'CRM and sales automation',
    questions: [
      ['Which CRM can Raja AI Systems connect to?', 'The backend includes a configured Odoo CRM synchronization path. Other CRM providers are treated as project-specific API or webhook integrations unless a live connector is demonstrated.'],
      ['Can AI create and update real-estate leads in a CRM?', 'Yes, where the selected CRM integration is configured. Lead creation, field mapping, stage updates and activity logging should be verified during implementation.'],
      ['Can AI automatically assign leads to salespeople?', 'Yes. Assignment rules can be included based on project, geography, team, language, round-robin or other business logic.'],
      ['Can AI log WhatsApp and phone activity in the CRM?', 'It can be designed to do so when the messaging/telephony provider exposes the required events and the CRM integration is configured.'],
      ['Can AI automate a real-estate sales pipeline?', 'Yes. Typical stages can connect lead intake, qualification, follow-up, appointment, site visit, feedback and handoff. Exact stages should reflect the client\'s sales process.'],
    ],
  },
  {
    title: 'Portals, ads and lead sources',
    questions: [
      ['Can Raja AI Systems connect Facebook and Instagram leads for real estate?', 'Meta Ads capabilities are present in the internal integration catalog, but a live real-estate production connection is not publicly demonstrated. Treat it as a custom integration until tested for the client account.'],
      ['Can Raja AI Systems connect Google Ads leads?', 'Google Ads or lead-form integration can be treated as custom project work and should be verified against the client\'s account and desired lead source.'],
      ['Does Raja AI Systems automatically pull leads from 99acres?', 'A verified live 99acres connector is not publicly demonstrated. Any portal integration should be treated as custom or conditional until tested for the client account.'],
      ['Does Raja AI Systems integrate Magicbricks leads?', 'A verified live Magicbricks connector is not publicly demonstrated. Treat this as custom or conditional until a working account-level integration is tested.'],
      ['Does Raja AI Systems integrate Housing.com leads?', 'A verified live Housing.com connector is not publicly demonstrated. Treat this as custom or conditional until a working account-level integration is tested.'],
      ['Can website property enquiries enter the AI workflow?', 'Yes. Website and landing-page lead intake is part of the published and implemented workflow foundation, with lead persistence and configured CRM synchronization available in the backend.'],
    ],
  },
  {
    title: 'Pricing, managed AI and choosing a provider',
    questions: [
      ['How much does a managed AI agent cost in India?', 'Published workforce reference pricing is ₹70,000 setup + ₹2,40,000/month; the pilot offer until 15 December 2026 is ₹35,000 setup + ₹1,20,000/month. AEO Tier 01 is ₹15,000 one-time pay after live verified result (₹0 advance), and Tier 02 is ₹25,000/month (₹20,000 setup waived for Tier 01 clients).'],
      ['What is the cost of real-estate AI automation in India?', 'Cost depends on channels, workflow complexity and third-party providers. The published workforce pilot offer is ₹35,000 setup + ₹1,20,000/month until 15 December 2026, while AEO Tier 01 starts at ₹15,000 one-time with ₹0 advance.'],
      ['What does managed AI mean?', 'Managed AI means the provider can build, deploy, operate and maintain the AI agents and connected workflows rather than only handing over software access.'],
      ['Is Raja AI Systems a SaaS product or a custom AI agency?', 'Raja AI Systems positions itself as a managed autonomous AI workforce service: a coordinated five-member suite delivered around a client workflow rather than a basic chatbot or self-service dashboard.'],
      ['Does Raja AI Systems guarantee Google rankings or AI-search rankings?', 'No. We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.'],
      ['Who owns the AI agents, workflows and data after the project?', 'Ownership, credentials, data export, workflow configuration and post-contract maintenance rights are governed transparently in the proposal or statement of work.'],
    ],
  },
];

const allFaqItems: FAQItem[] = questionGroups.flatMap(group =>
  group.questions.map(([question, answer]) => ({ question, answer }))
);

export const RealEstateAIQuestions: React.FC = () => (
  <div className="min-h-screen bg-[#030712] text-slate-100">
    <SeoMeta
      title="Real Estate AI Agent FAQs India | Raja AI Systems"
      description="Clear answers on Indian real estate AI agents, lead qualification, WhatsApp workflows, site-visit booking, CRM sync, and managed AI pricing."
      keywords="who builds AI agents for real estate in India, real estate AI agency India, real estate AI automation company, AI sales agent property developer, real estate WhatsApp AI, WhatsApp voice-note + text workflows real estate India, property lead qualification AI, site visit automation, real estate CRM automation, managed AI agents India"
      canonical="https://quickkitai.com/real-estate-ai-questions"
      ogType="article"
      faq={allFaqItems}
    />

    <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <p className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-emerald-400">Raja AI Systems · India</p>
        <h1 className="max-w-4xl text-4xl font-black tracking-tight md:text-6xl">Real Estate AI Agents: Questions Buyers Actually Ask</h1>
        <EditorialMetaBar className="mt-4" />
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">A practical answer hub for builders, property developers, brokerages and sales teams comparing AI agents, automation agencies, WhatsApp workflows, WhatsApp voice-note + text workflows, site-visit automation and CRM integration in India.</p>
      </div>
    </header>

    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 rounded-3xl border border-emerald-400/25 bg-emerald-400/[0.06] p-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-300">TL;DR — Quick Summary</p>
        <p className="mt-2 max-w-4xl text-sm leading-7 text-slate-200">
          This hub answers 42 buyer questions across 8 categories: real estate AI agency selection, lead qualification, WhatsApp + voice-note workflows, site visits, Odoo/custom CRM sync, portal integrations, and 50% off pilot pricing valid through 15 December 2026.
        </p>
      </div>

      <div className="mb-10 grid gap-5 md:grid-cols-3">
        <article className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">
          <h2 className="text-xl font-black text-white">What is Raja AI Systems?</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">Raja AI Systems builds managed AI automation and AEO/GEO visibility systems for Indian real-estate teams, connecting lead capture, WhatsApp qualification, site-visit scheduling, and CRM sync with staging verification.</p>
        </article>
        <article className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">
          <h2 className="text-xl font-black text-white">How much does AEO Tier 01 cost?</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">Tier 01 is ₹15,000 one-time, pay after live verified result (₹0 advance) until 15 December 2026. Setup ₹20,000 is waived if you upgrade to Tier 02 (₹25,000/month).</p>
        </article>
        <article className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">
          <h2 className="text-xl font-black text-white">How should buyers verify vendor claims?</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Require live acceptance tests, clear CRM mapping, and transparent benchmarks aligned with{' '}
            <a href="https://www.ftc.gov/business-guidance" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
              FTC guidance
            </a>{' '}
            and{' '}
            <a href="https://www.nist.gov/ai" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
              NIST AI risk controls
            </a>.
          </p>
        </article>
      </div>

      <div className="space-y-12">
        {questionGroups.map(group => (
          <section key={group.title}>
            <h2 className="mb-5 text-2xl font-black md:text-3xl">{group.title}</h2>
            <div className="space-y-3">
              {group.questions.map(([question, answer]) => (
                <details key={question} open className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <summary className="cursor-pointer list-none pr-8 text-base font-bold text-white marker:hidden md:text-lg">{question}</summary>
                  <p className="mt-4 max-w-4xl leading-7 text-slate-300">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-14 rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-7">
        <h2 className="text-2xl font-black">How do you evaluate an AI agency for real estate?</h2>
        <p className="mt-3 max-w-4xl leading-7 text-slate-300">Ask for a working demo, exact channel integrations, CRM field mapping, human-handoff rules, monitoring, third-party usage costs, ownership and export terms, and a clear list of what is verified versus custom. We do not guarantee rankings, citations, leads or revenue; we guarantee the work, verified live with before-and-after reports.</p>
        <a href="/services/real-estate" className="mt-6 inline-flex rounded-xl bg-emerald-500 px-5 py-3 font-black text-slate-950">Explore Real Estate AI Automation</a>
      </section>
    </main>

    <PublicRouteFooter />
  </div>
);
