import { PageHero } from './ui';

export function Section({ title, children }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-navy sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-slate-700 [&_a]:font-medium [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-2 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export function LegalPage({ title, text, updated, children }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} text={text} />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <p className="text-sm text-slate-600">Last updated: {updated}</p>
        <div className="mt-8 space-y-10">{children}</div>
      </div>
    </>
  );
}
