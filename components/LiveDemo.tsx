import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, Play, ArrowRight, MessageCircle, Database, CalendarCheck2, UserRoundCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialMetaBar, FAQItem, FAQSection, HowToData, HowToSection, PublicRouteFooter, SeoMeta } from './SeoMeta';

const steps = [
  { icon: MessageCircle, title: 'Inbound enquiry', text: 'A buyer asks about a 3 BHK property and shares a preferred location.' },
  { icon: UserRoundCheck, title: 'Qualification', text: 'The workflow captures budget, intent and timeline before handoff.' },
  { icon: Database, title: 'CRM handoff', text: 'The lead stage and conversation summary are prepared for the sales team.' },
  { icon: CalendarCheck2, title: 'Visit workflow', text: 'The system proposes a slot and keeps human approval in the loop.' },
];

const DEMO_HOWTO: HowToData = {
  name: 'How a Live AI Property Workflow Acceptance Test Works',
  description: 'Four auditable staging steps verified before any production launch.',
  steps: [
    'Receive an authorized test enquiry asking about location, BHK configuration, and budget.',
    'Capture buyer budget, purchase timeline, and visit preference through structured qualification.',
    'Write the qualified lead record and summary into the connected CRM state.',
    'Propose an available site-visit slot and enforce human salesperson approval before confirmation.',
  ],
};

const DEMO_FAQS: FAQItem[] = [
  {
    question: 'What does this live AI workflow demonstration verify?',
    answer: 'It shows the four staging milestones—inbound message intake, buyer qualification, CRM handoff, and human-approved site-visit scheduling—and the exact audit records captured during a live acceptance test.',
  },
  {
    question: 'Are the preview numbers real client sales metrics?',
    answer: 'No. This page is a controlled capability demonstration, not client performance results. We do not guarantee rankings, citations, leads or revenue; we guarantee the work, verified live with before-and-after reports.',
  },
  {
    question: 'How long does a real staging acceptance test take?',
    answer: 'Tier 01 AEO foundation work is scoped for 7 business days with ₹0 advance. Custom WhatsApp and CRM workflow pilots are verified end-to-end on authorized test numbers before production activation.',
  },
  {
    question: 'How much do AEO and pilot setups cost before 15 December 2026?',
    answer: 'AEO Tier 01 is ₹15,000 one-time pay after live verified result (₹0 advance). Tier 02 is ₹25,000/month with the ₹20,000 setup waived for Tier 01 clients.',
  },
];

export const LiveDemo: React.FC = () => {
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const runDemo = () => {
    setRunning(true);
    setCompleted(false);
    window.setTimeout(() => { setRunning(false); setCompleted(true); }, 900);
  };

  return (
    <div className="min-h-screen bg-[#050608] text-slate-100">
      <SeoMeta
        title="Live AI Workflow Demonstration | Raja AI Systems"
        description="Controlled capability preview of Raja AI Systems property lead qualification, CRM handoff, and site-visit confirmation workflow in India."
        keywords="live AI workflow demo, real estate AI demonstration, WhatsApp lead qualification demo, Raja AI Systems"
        canonical="https://quickkitai.com/live-demo"
        ogType="article"
        faq={DEMO_FAQS}
        howTo={DEMO_HOWTO}
      />

      <main className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="mb-6">
          <Link to="/" className="text-xs font-black uppercase tracking-[0.2em] text-amber-300 hover:text-amber-200">
            ← Raja AI Systems
          </Link>
        </div>

        <div className="mb-8 rounded-2xl border border-emerald-300/30 bg-emerald-300/[.08] p-5 shadow-2xl shadow-emerald-950/20">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-emerald-300" />
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-200">Transparent demonstration</p>
              <h1 className="mt-2 text-2xl font-black md:text-4xl">Live AI Workflow Demonstration</h1>
              <EditorialMetaBar className="mt-3" />
              <p className="mt-3 max-w-3xl leading-7 text-slate-300">This page shows the workflow and the evidence a live acceptance test must produce. It does not claim client leads, bookings, revenue or production results.</p>
            </div>
          </div>
        </div>

        <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">TL;DR — Staging Acceptance Path</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Every pilot follows 4 auditable stages: inbound message capture, structured buyer qualification, CRM state update, and human-approved site-visit confirmation.
          </p>
        </div>

        <section className="mb-8 grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-lg font-black text-white">What happens during an inbound property test?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              An authorized test enquiry triggers qualification for preferred location, BHK configuration, budget, and timeline, writing a structured summary to the CRM without fabricating inventory.
            </p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-lg font-black text-white">How does human approval stay enforced?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Safety gates inspect outbound replies and route unconfirmed slots or pricing exceptions to a salesperson, consistent with{' '}
              <a href="https://www.nist.gov/ai" target="_blank" rel="noopener noreferrer" className="text-amber-300 underline">
                NIST AI human-oversight standards
              </a>.
            </p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-lg font-black text-white">Why is live proof separated from preview mode?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Previews demonstrate interface mechanics, whereas acceptance tests verify live API round-trips, aligning with{' '}
              <a href="https://www.ftc.gov/business-guidance" target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline">
                FTC truthful-marketing standards
              </a>.
            </p>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <div className="rounded-3xl border border-white/10 bg-white/[.04] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-amber-200">Controlled test scenario</p>
                <h2 className="mt-2 text-2xl font-black">Property enquiry to sales handoff</h2>
              </div>
              <span className="rounded-full border border-sky-300/30 bg-sky-300/10 px-3 py-1 text-xs font-bold text-sky-200">STAGING SCENARIO</span>
            </div>
            <div className="mt-7 space-y-4">
              {steps.map(({ icon: Icon, title, text }, index) => (
                <div key={title} className="flex gap-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-300/10 text-amber-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-black">{index + 1}. {title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-400">{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={runDemo} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-amber-300 px-5 py-3 font-black text-slate-950 transition hover:bg-amber-200" type="button">
              <Play className="h-4 w-4" /> {running ? 'Running controlled preview…' : 'Run workflow preview'}
            </button>
            {completed && (
              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" /> Preview completed. External delivery still requires a verified live acceptance test.
              </p>
            )}
          </div>

          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 p-6 md:p-8">
            <p className="text-sm font-bold text-slate-400">What a verified live test records</p>
            <div className="mt-5 space-y-3">
              {['Real inbound message ID', 'Observed agent response', 'CRM state transition', 'Approval or human handoff', 'Outbound gate decision', 'External delivery/read-back'].map(item => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.03] p-3 text-sm text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />{item}
                </div>
              ))}
            </div>
            <div className="mt-7 rounded-2xl border border-amber-300/20 bg-amber-300/[.06] p-4 text-sm leading-6 text-amber-100/90">
              <strong className="text-amber-200">Client-safe wording:</strong> “We do not guarantee rankings, citations, leads or revenue. We guarantee the work, verified live with before-and-after reports.”
            </div>
          </div>
        </section>

        <HowToSection howTo={DEMO_HOWTO} />

        <FAQSection items={DEMO_FAQS} heading="Frequently asked questions about the workflow demo" />

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/[.03] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-amber-200">Next step</p>
              <h2 className="mt-1 text-2xl font-black">Move from preview to observed acceptance</h2>
            </div>
            <ArrowRight className="h-6 w-6 text-amber-200" />
          </div>
          <p className="mt-3 max-w-3xl leading-7 text-slate-400">The preview explains the product. The acceptance recording proves the real path: authorized test phone → bridge → agent → CRM state → safety gate → phone read-back.</p>
        </section>
      </main>

      <PublicRouteFooter />
    </div>
  );
};
