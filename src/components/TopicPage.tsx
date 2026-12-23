import BeachSources from './BeachSources';
import { BASE_URL, CATEGORY_LABELS, type Locale, type TopicEntry, type TopicLocaleContent } from '@/lib/topic-types';
import { getTopic, topicContent } from '@/lib/topics';
import { nearbyText } from '@/lib/nearby/directory';
import TopicFaq from './TopicFaq';
import MuelleUnoSailing from './MuelleUnoSailing';
import TravelHero from './TravelHero';
import { photos } from '@/lib/nearby/photos';
import { getPlace, mapsFor } from '@/lib/nearby/directory';
import fieldNotes from '@/lib/topic-field-notes.json';

type Props = {
  locale: Locale;
  slug: string;
  entry: TopicEntry;
  content: TopicLocaleContent;
};

const SITE_NAME = 'Playa la Malagueta';

export default function TopicPage({ locale, slug, entry, content }: Props) {
  const localeKey = locale;
  const note = fieldNotes[slug as keyof typeof fieldNotes];
  const stop = note && getPlace(note.place);
  const routeOverride = note && 'routeOverride' in note ? note.routeOverride[locale] : undefined;
  const stopLabels = {
    en: { plan: 'Planning this visit', stop: 'A nearby stop', guide: 'Walking directions and visitor information', map: 'Map of this stop' },
    es: { plan: 'Cómo organizar la visita', stop: 'Una parada cercana', guide: 'Recorrido a pie e información de visita', map: 'Mapa de esta parada' },
    zh: { plan: '具体怎么安排', stop: '可搭配的周边景点', guide: '步行路线与参观详情', map: '查看此站地图' },
  }[locale];
  const categoryLabel = CATEGORY_LABELS[entry.category][localeKey];
  const homeUrl = `${BASE_URL}/${locale}`;
  const topicUrl = `${BASE_URL}/${locale}/${slug}`;

  const localNames:Record<string,string>={
    'muelle-uno':'Muelle Uno','centre-pompidou':'Centre Pompidou Málaga','la-farola':'La Farola de Málaga',
    'malagueta-bullring':'Plaza de Toros de La Malagueta','english-cemetery':'Cementerio Inglés de Málaga',
    'parque-de-malaga':'Parque de Málaga','la-caleta':'Playa de La Caleta','gibralfaro':'Castillo de Gibralfaro','pedregalejo':'Playa de Pedregalejo'
  };
  const subject=localNames[slug];
  const image=subject?photos[slug]:undefined;
  const map=mapsFor(subject??'Playa de La Malagueta');
  const caption=subject??'Playa de La Malagueta';
  const mapLabel={en:'Open location on Google Maps',es:'Ver ubicación en Google Maps',zh:'在 Google 地图查看地点'}[locale];
  const reviewLabel={en:'Latest visitor reviews',es:'Opiniones recientes',zh:'查看最新游客评价'}[locale];
  const related = (entry.related || [])
    .map((relSlug) => {
      const relEntry = getTopic(relSlug);
      if (!relEntry) return null;
      const relContent = topicContent(relSlug, locale);
      if (!relContent) return null;
      return {
        slug: relSlug,
        title: relContent.title,
        category: CATEGORY_LABELS[relEntry.category][locale],
      };
    })
    .filter((x): x is { slug: string; title: string; category: string } => x !== null);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${topicUrl}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE_NAME,
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: categoryLabel,
        item: `${homeUrl}#guides`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: content.title,
        item: topicUrl,
      },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': topicUrl,
    name: content.title,
    description: content.description,
    url: topicUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: BASE_URL,
    },
    about: {
      '@id': `${BASE_URL}/#attraction`,
    },
    breadcrumb: {
      '@id': `${topicUrl}#breadcrumb`,
    },
    inLanguage: locale === 'zh' ? 'zh-CN' : locale === 'es' ? 'es-ES' : 'en',
    lastReviewed: content.updated,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main>
        <TravelHero title={content.title} subtitle={content.description}
          photo={image?.file??'/gallery/playa-la-malagueta (1).jpg'} alt={caption}
          breadcrumb={<nav className="mb-4 flex flex-wrap gap-3 text-sm"><a className="underline" href={homeUrl}>{SITE_NAME}</a><a className="underline" href={`/${locale}/nearby`}>{nearbyText[locale].directory}</a><span>{categoryLabel}</span></nav>}>
          <a className="rounded-full bg-white/15 px-4 py-2 underline" href={map}>{mapLabel}</a>
          <a className="underline" href={map}>{reviewLabel}</a>
        </TravelHero>
        {image&&<p className="mx-auto mt-3 max-w-4xl px-4 text-xs text-[var(--text-muted)]">{caption} · <a className="underline" href={image.source}>{image.artist}</a> {image.license}</p>}
        {/* Intro */}
        <section className="section-padding pt-0">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <p
              className="text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {content.intro}
            </p>
            {slug === 'muelle-uno' && <MuelleUnoSailing locale={locale} />}
            {(slug === 'getting-here' || slug === 'facilities') && <BeachSources locale={locale} slug={slug} />}
          </div>
        </section>

        {/* Sections */}
        <section className="section-padding pt-0">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
            {content.sections.map((section) => (
              <div key={section.id} id={section.id}>
                <h2
                  className="font-display text-2xl sm:text-3xl font-semibold mb-4"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {section.title}
                </h2>
                <div
                  className="text-base leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {section.content.split('\n\n').map((para, i) => (
                    <p key={i} className={i > 0 ? 'mt-3' : ''}>
                      {para}
                    </p>
                  ))}
                  {section.items && (
                    <ol className="mt-5 space-y-4">
                      {section.items.map((item, index) => (
                        <li key={item.title} className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 sm:p-5">
                          <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                            {index + 1}. {item.title}
                          </h3>
                          <p className="mt-2">{item.content}</p>
                          {item.link && (
                            <a className="mt-2 inline-block text-sm underline" href={item.link.href}>
                              {item.link.label}
                            </a>
                          )}
                        </li>
                      ))}
                    </ol>
                  )}
                  {section.links && (
                    <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                      {section.links.map(({ href, label }) => (
                        <li key={href}><a className="underline" href={href}>{label}</a></li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {note && stop && (
          <section className="section-padding pt-0" id="visit-plan">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-4">{stopLabels.plan}</h2>
              <p className="leading-relaxed mb-8">{note[locale]}</p>
              <aside aria-label={stopLabels.stop} className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5">
                <h3 className="font-display text-xl font-semibold">{stopLabels.stop} · {stop.title[locale]}</h3>
                <p className="leading-relaxed my-3">{routeOverride ?? stop[note.detail as 'route' | 'observation' | 'access'][locale]}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm underline">
                  <a href={`/${locale}/nearby/${stop.slug}`}>{stopLabels.guide}</a>
                  <a href={mapsFor(stop.mapName ?? stop.name)}>{stopLabels.map}</a>
                </div>
              </aside>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="section-padding pt-0" style={{ background: 'var(--bg-secondary)' }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              FAQ
            </h2>
            <TopicFaq items={content.faq} />
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="section-padding pt-0">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold mb-6"
                style={{ color: 'var(--text-primary)' }}
              >
                {locale === 'es' ? 'Temas relacionados' : locale === 'zh' ? '相关主题' : 'Related guides'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((item) => (
                  <a
                    key={item.slug}
                    href={`/${locale}/${item.slug}`}
                    className="block p-5 rounded-xl transition-colors hover:bg-white/5"
                    style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
                  >
                    <span className="text-xs" style={{ color: 'var(--accent)' }}>
                      {item.category}
                    </span>
                    <p
                      className="font-display text-lg font-semibold mt-1"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.title}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
