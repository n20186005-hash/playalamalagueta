import { useTranslations, useLocale } from 'next-intl';

export default function CookieSettingsContent() {
  const t = useTranslations('cookieSettings');
  const ht = useTranslations('header');
  const locale = useLocale();
  const homeHref = `/${locale}`;

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <a
          href={homeHref}
          className="inline-flex items-center gap-2 text-sm font-medium mb-10 transition-colors"
          style={{ color: 'var(--accent)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          {ht('backToHome')}
        </a>

        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h1>
        <p className="text-sm mb-10" style={{ color: 'var(--text-muted)' }}>{t('description')}</p>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <div className="space-y-4">
          {(['essential', 'maps'] as const).map((section) => (
            <section
              key={section}
              className="rounded-xl p-5 sm:p-6"
              style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
            >
              <h2 className="font-display text-base font-semibold">{t(`${section}.title`)}</h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {t(`${section}.description`)}
              </p>
            </section>
          ))}
        </div>
        <a href={`${homeHref}/privacy-policy`} className="mt-8 inline-block text-sm font-medium underline">
          {t('privacyLink')}
        </a>
      </div>
    </div>
  );
}
