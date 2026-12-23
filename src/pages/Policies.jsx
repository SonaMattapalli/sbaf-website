import { useSearchParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { PageHero, Reveal } from '../components/ui';
import { POLICIES, SITE } from '../data/site';

const COPY = {
  en: { eyebrow: 'Customer Protection', title: 'Policies', view: 'View PDF', folder: 'documents',
    text: `The Fair Practices Code and other policies of ${SITE.legalName}, approved by the Board and effective from 16 October 2026.` },
  te: { eyebrow: 'కస్టమర్ రక్షణ', title: 'విధానాలు', view: 'PDF చూడండి', folder: 'documents/te',
    text: `${SITE.legalName} యొక్క న్యాయమైన పద్ధతుల నియమావళి మరియు ఇతర విధానాలు. వీటిని బోర్డు ఆమోదించింది; ఇవి 16 అక్టోబర్ 2026 నుండి అమలులో ఉన్నాయి.`,
    note: 'గమనిక: ఇది సౌలభ్యం కోసం ఇచ్చిన తెలుగు అనువాదం. తెలుగు మరియు ఇంగ్లీషు ప్రతుల మధ్య ఏదైనా తేడా ఉంటే, బోర్డు ఆమోదించిన ఇంగ్లీషు ప్రతే వర్తిస్తుంది.' },
};

function LanguageSwitch({ lang, onChange }) {
  return (
    <div role="group" aria-label="Language / భాష" className="mx-auto mb-10 flex w-fit rounded-full border border-navy/10 bg-white p-1.5 shadow-sm">
      {[['en', 'English'], ['te', 'తెలుగు']].map(([code, label]) => (
        <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => onChange(code)}
          className={`min-w-[7.5rem] rounded-full px-6 py-2.5 text-sm font-semibold transition ${lang === code ? 'bg-navy text-white' : 'text-navy hover:bg-navy/5'}`}>
          {label}
        </button>
      ))}
    </div>
  );
}

export default function Policies() {
  // The language is kept in the address (/policies?lang=te) so the Telugu page can be shared as a link.
  const [params, setParams] = useSearchParams();
  const lang = params.get('lang') === 'te' ? 'te' : 'en';
  const copy = COPY[lang];

  return (
    <div lang={lang}>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} text={copy.text} />

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <LanguageSwitch lang={lang} onChange={(code) => setParams(code === 'te' ? { lang: 'te' } : {}, { replace: true })} />
          {copy.note && <p className="mb-6 rounded-2xl border border-gold/40 bg-gold/10 px-5 py-4 text-sm leading-relaxed text-navy">{copy.note}</p>}
          <ul className="space-y-4">
            {POLICIES.map((p) => {
              const { title, text } = lang === 'te' ? p.te : p;
              return (
                <Reveal key={p.file} as="li">
                  <a href={`${import.meta.env.BASE_URL}${copy.folder}/${p.file}`} target="_blank" rel="noreferrer"
                    className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm transition hover:shadow-lg sm:p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy font-heading text-sm font-semibold tabular-nums text-gold">{p.file.slice(0, 2)}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-heading text-lg font-bold leading-snug text-navy">{title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate-600">{text}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy">
                      <span className="sr-only sm:not-sr-only">{copy.view}</span>
                      <ExternalLink aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
