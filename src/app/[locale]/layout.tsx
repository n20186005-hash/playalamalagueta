import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata } from 'next';

const BASE_URL = 'https://playalamalagueta.com';
const HERO_IMAGE = `${BASE_URL}/gallery/playa-la-malagueta%20(1).jpg`;
const DOMAIN_NAME = 'playalamalagueta.com';
const ATTRACTION_FULL_NAME = 'Playa de la Malagueta';
const ATTRACTION_SHORT_NAME = 'Playa la Malagueta';
const CITY_NAME = 'Málaga';
const STATE_PROVINCE = 'Andalucía';
const COUNTRY_NAME = 'Spain';
const COUNTRY_CODE_2LETTER = 'ES';
const POSTAL_CODE = '29016';
const LATITUDE = 36.717051;
const LONGITUDE = -4.4102835;
const MAPS_SHARE_URL = 'https://maps.app.goo.gl/hLbRvdwVPo37TgFq8';
const GOVT_TOURISM_URL = 'https://visita.malaga.eu/';
const NEARBY_LANDMARK_1 = 'Plaza de Toros de La Malagueta';
const NEARBY_LANDMARK_2 = 'Paseo Marítimo Pablo Ruiz Picasso';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const TITLES = {
  "en": "Malagueta Beach, Málaga – Directions, Sunbeds & Facilities",
  "es": "Playa de la Malagueta en Málaga – Accesos y servicios",
  "zh": "马拉加马拉盖塔海滩 Playa de la Malagueta｜交通与设施"
};
const DESCRIPTIONS = {
  "en": "Find the sand from Málaga’s old town or Muelle Uno, choose a meeting point and check showers, sunbed hire and assisted bathing before your visit.",
  "es": "Llega a la playa desde el centro o Muelle Uno, elige dónde quedar y consulta aseos, duchas, alquiler de hamacas y reserva de baño asistido.",
  "zh": "从马拉加老城或一号码头步行到马拉盖塔海滩，认清街区、斗牛场与沙滩的位置，查找厕所、淋浴、躺椅租赁和无障碍助浴预约方式。"
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const localeKey = (locale === 'zh' || locale === 'en' || locale === 'es') ? locale : 'en';

  const zhUrl = `${BASE_URL}/zh`;
  const enUrl = `${BASE_URL}/en`;
  const esUrl = `${BASE_URL}/es`;
  const selfUrl = locale === 'zh' ? zhUrl : locale === 'en' ? enUrl : esUrl;

  return {
    metadataBase: new URL(BASE_URL),
    title: TITLES[localeKey],
    description: DESCRIPTIONS[localeKey],
    alternates: {
      canonical: selfUrl,
      languages: {
        'zh': zhUrl,
        'en': enUrl,
        'es': esUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title: TITLES[localeKey],
      description: DESCRIPTIONS[localeKey],
      url: selfUrl,
      siteName: 'Playa la Malagueta',
      locale: locale === 'zh' ? 'zh_CN' : locale === 'en' ? 'en_US' : 'es_ES',
      type: 'website',
      images: [
        {
          url: HERO_IMAGE,
          alt: `Playa de la Malagueta - Main view in ${CITY_NAME}, ${COUNTRY_NAME}`,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: TITLES[localeKey],
      description: DESCRIPTIONS[localeKey],
      images: [HERO_IMAGE],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const localeKey = (locale === 'zh' || locale === 'en' || locale === 'es') ? locale : 'en';
  const selfUrl = locale === 'zh' ? `${BASE_URL}/zh` : locale === 'en' ? `${BASE_URL}/en` : `${BASE_URL}/es`;

  const touristAttractionSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${BASE_URL}/#attraction`,
    name: ATTRACTION_FULL_NAME,
    alternateName: [ATTRACTION_SHORT_NAME, `${CITY_NAME} ${ATTRACTION_FULL_NAME}`, '拉马拉格塔海滩', '马拉盖塔海滩'],
    description: DESCRIPTIONS[localeKey],
    url: selfUrl,
    image: [HERO_IMAGE],
    isAccessibleForFree: true,
    publicAccess: true,
    telephone: '+34951926020',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'P.º Marítimo Pablo Ruiz Picasso',
      addressLocality: CITY_NAME,
      addressRegion: STATE_PROVINCE,
      postalCode: POSTAL_CODE,
      addressCountry: COUNTRY_CODE_2LETTER,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: LATITUDE,
      longitude: LONGITUDE,
    },
    hasMap: MAPS_SHARE_URL,
    sameAs: [
      MAPS_SHARE_URL,
      GOVT_TOURISM_URL,
    ],
    amenityFeature: [
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Public Toilets',
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Showers',
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Lifeguard',
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Wheelchair Accessible',
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Sun loungers and umbrellas rental',
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Children\'s Playground',
      },
    ],
  };

  return (
    <html lang={locale === 'zh' ? 'zh-CN' : locale === 'es' ? 'es-ES' : 'en'} suppressHydrationWarning>
      <head>
        <meta name="google-adsense-account" content="ca-pub-9279583389810634" />
        {/* Keep the script inert and out of React's script preload handling. */}
        <template
          dangerouslySetInnerHTML={{
            __html: '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9279583389810634" crossorigin="anonymous"></script>',
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(touristAttractionSchema) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
