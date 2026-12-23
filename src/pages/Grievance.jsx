import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronDown, ArrowDown, ArrowRight, FileText, User, BadgeCheck, Mail, Phone, MapPin, Clock, Globe } from 'lucide-react';
import { PageHero, Reveal, SectionHeading } from '../components/ui';
import { GRIEVANCE_LEVELS, SITE } from '../data/site';

// [icon, label, value, link, spans both columns]
const detailRows = (l) => [
  [User, 'Name', l.name],
  [BadgeCheck, 'Designation', l.designation],
  [Mail, 'Email ID', l.email, `mailto:${l.email}`],
  [Phone, 'Phone', l.phone, `tel:${SITE.phone}`],
  [Clock, 'Timeline', l.timeline],
  [MapPin, 'Address', l.address, null, true],
  [Globe, 'Online (CMS portal)', l.portal, l.portal, true],
  [Mail, 'RBI Ombudsman, by post', l.post, null, true],
  [MapPin, 'RBI Regional Office', l.regionalOffice, null, true],
].filter(([, , value]) => value);

function ContactLink({ href, children, className = '' }) {
  const external = href.startsWith('http');
  return (
    <a href={href} className={`break-words underline-offset-2 hover:underline ${className}`}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{children}</a>
  );
}

export default function Grievance() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero eyebrow="Customer Protection" title="Grievance Redressal"
        text="Your concerns matter. Raise a complaint with us, and escalate it if you are not satisfied with the response." />

      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Escalation Process" title="Four Levels of Resolution"
            text={`In case of any complaints or grievances, customers can use the following Grievance Redressal Mechanism set up by ${SITE.legalName}. We acknowledge every complaint within 2 working days with a reference number, and there is no charge for lodging one.`} />

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
            <div className="space-y-4">
              {GRIEVANCE_LEVELS.map((l, i) => {
                const isOpen = open === i;
                return (
                  <Reveal key={l.level} delay={i * 0.06} className="rounded-3xl bg-white shadow-sm">
                    <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center gap-4 p-5 text-left sm:p-6">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy font-heading tabular-nums text-sm font-semibold text-gold">0{l.level}</span>
                      <span className="flex-1">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">Level {l.level}</span>
                        <span className="block font-heading text-lg font-bold leading-snug text-navy">{l.title}</span>
                      </span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-slate-400 transition ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <div className="px-5 pb-6 sm:px-6">
                            <p className="mb-4 text-sm leading-relaxed text-slate-600">{l.when}</p>
                            <div className="grid gap-5 rounded-2xl bg-background p-5 sm:grid-cols-2">
                              {detailRows(l).map(([Icon, label, value, href, wide]) => (
                                <div key={label} className={`flex gap-3 ${wide ? 'sm:col-span-2' : ''}`}>
                                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold"><Icon className="h-4 w-4" /></span>
                                  <span className="min-w-0">
                                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">{label}</span>
                                    <span className="block text-sm font-medium leading-relaxed text-navy">
                                      {href ? <ContactLink href={href}>{value}</ContactLink> : value}
                                    </span>
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.1} className="rounded-3xl bg-navy p-6 sm:p-8">
              <h3 className="text-center font-heading text-xl font-bold text-white">Grievance Redressal Flowchart</h3>
              <div className="mx-auto mt-3 h-[3px] w-12 rounded-full bg-gold" />
              <ol className="mt-8">
                {GRIEVANCE_LEVELS.map((l, i) => {
                  const first = i === 0;
                  return (
                    <li key={l.level}>
                      {!first && <ArrowDown aria-hidden="true" className="mx-auto my-2 h-5 w-5 text-gold/70" />}
                      <div className={`rounded-2xl px-5 py-4 text-center ${first ? 'bg-cream text-navy' : 'border border-white/10 bg-navy-800 text-white'}`}>
                        <p className="text-sm">
                          <span className={first ? 'text-navy/70' : 'text-gold'}>Level {l.level}</span>{' '}
                          <span className="font-bold">{l.name || l.short}</span>
                        </p>
                        {l.designation && <p className="mt-1 text-xs text-white/75">{l.designation}</p>}
                        <p className={`mt-1 text-xs ${first ? 'text-navy/80' : 'text-white/80'}`}>
                          <ContactLink href={l.email ? `mailto:${l.email}` : l.portal}>{l.email || l.portal.replace('https://', '')}</ContactLink>
                        </p>
                        {l.timeline && <p className={`mt-2 text-xs font-medium ${first ? 'text-navy' : 'text-gold'}`}>{l.timeline}</p>}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </Reveal>
          </div>

          <Reveal className="mt-8">
            <Link to="/policies" className="group flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm transition hover:shadow-lg sm:p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-gold"><FileText className="h-5 w-5" /></span>
              <span className="flex-1">
                <span className="block font-heading text-lg font-bold text-navy">Policies</span>
                <span className="mt-0.5 block text-sm text-slate-600">Read our Fair Practices Code, Grievance Redressal Policy and other policies.</span>
              </span>
              <ArrowRight aria-hidden="true" className="h-5 w-5 text-navy transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
