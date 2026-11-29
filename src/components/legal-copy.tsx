"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useI18n } from "@/components/language";
import { pastelSerif } from "@/components/pastel-chrome";

export function ImpressumArticle() {
  const t = useI18n();

  useEffect(() => {
    document.title = t.meta.imprintTitle;
  }, [t.meta.imprintTitle]);

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <p className="text-xs tracking-[0.18em] text-[var(--clay-deep)] uppercase">{t.imprint.label}</p>
      <h1 className={`${pastelSerif} mt-3 text-5xl`}>{t.imprint.title}</h1>
      <p className="mt-6 text-lg leading-8">{t.imprint.intro}</p>
      <dl className="mt-10 space-y-6">
        {t.imprint.fields.map(([label, value]) => (
          <div key={label} className="border-t border-[var(--clay)]/25 pt-4">
            <dt className="text-sm tracking-[0.12em] text-[var(--clay-deep)] uppercase">{label}</dt>
            <dd className="mt-2 text-lg leading-7">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-10">
        <Link href="/datenschutz" className="text-[var(--clay-deep)] underline underline-offset-4">
          {t.imprint.privacy}
        </Link>
      </p>
    </article>
  );
}

export function PrivacyArticle() {
  const t = useI18n();

  useEffect(() => {
    document.title = t.meta.privacyTitle;
  }, [t.meta.privacyTitle]);

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <p className="text-xs tracking-[0.18em] text-[var(--clay-deep)] uppercase">{t.privacy.label}</p>
      <h1 className={`${pastelSerif} mt-3 text-5xl`}>{t.privacy.title}</h1>
      <p className="mt-6 text-lg leading-8">{t.privacy.intro}</p>
      <dl className="mt-10 space-y-6">
        {t.privacy.fields.map(([label, value]) => (
          <div key={label} className="border-t border-[var(--clay)]/25 pt-4">
            <dt className="text-sm tracking-[0.12em] text-[var(--clay-deep)] uppercase">{label}</dt>
            <dd className="mt-2 text-lg leading-7">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-10">
        <Link href="/impressum" className="text-[var(--clay-deep)] underline underline-offset-4">
          {t.privacy.imprint}
        </Link>
      </p>
    </article>
  );
}
