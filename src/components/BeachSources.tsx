import { cityBeach } from '@/lib/nearby/directory';
import type { Locale } from '@/lib/topic-types';

const guide = 'https://www.malaga.eu/export/sites/malagaeu/la-ciudad/playas/.galleries/Documentos-Playas/REVISTA_PLAYA_2026_2027.pdf';
const labels = {
  en: ['Walking routes', 'Beach facilities', 'City beach information', 'Assisted bathing (city guide, PDF)'],
  es: ['Rutas a pie', 'Servicios de playa', 'Ficha municipal', 'Baño asistido (guía municipal, PDF)'],
  zh: ['步行路线', '海滩设施', '市政海滩资料', '助浴预约（市政府指南 PDF）'],
};

export default function BeachSources({ locale, slug }: { locale: Locale; slug?: string }) {
  const [walk, facilities, city, access] = labels[locale];
  return (
    <nav className="mt-4 flex flex-wrap gap-4 text-sm underline underline-offset-4">
      {slug !== 'getting-here' && <a href={`/${locale}/getting-here`}>{walk}</a>}
      {slug !== 'facilities' && <a href={`/${locale}/facilities`}>{facilities}</a>}
      {slug && <a href={cityBeach}>{city}</a>}
      <a href={guide}>{access}</a>
    </nav>
  );
}
