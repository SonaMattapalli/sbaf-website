import { ExternalLink } from 'lucide-react';
import { PageHero, Reveal } from '../components/ui';
import { POLICIES, SITE } from '../data/site';

function PdfLink({ file, lang, label, title }) {
  return (
    <a href={`${import.meta.env.BASE_URL}documents/${file}`} target="_blank" rel="noreferrer" lang={lang} aria-label={`${title} (${label}, PDF)`}
      className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 px-4 py-2 text-sm font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white">
      {label} <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
    </a>
  );
}

export default function Policies() {
  return (
    <>
      <PageHero eyebrow="Customer Protection" title="Policies"
        text={`The Fair Practices Code and other policies of ${SITE.legalName}, approved by the Board and effective from 16 October 2026.`} />

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <ul className="space-y-4">
            {POLICIES.map((p) => (
              <Reveal key={p.file} as="li" className="flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
                <div className="flex min-w-0 flex-1 items-start gap-4 sm:items-center">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy font-heading text-sm font-semibold tabular-nums text-gold">{p.file.slice(0, 2)}</span>
                  <div className="min-w-0">
                    <h2 className="text-lg font-bold leading-snug text-navy">{p.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.text}</p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2 pl-16 sm:pl-0">
                  <PdfLink file={p.file} lang="en" label="English" title={p.title} />
                  {p.teluguFile && <PdfLink file={p.teluguFile} lang="te" label="తెలుగు" title={p.title} />}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
