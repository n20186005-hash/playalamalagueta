import type { Locale } from '@/lib/topic-types';

const bookingUrl = 'https://www.viator.com/tours/Malaga/Malaga-Sailing-Bay/d956-124254P6?pid=P00339361&mcid=42383&medium=link&campaign=playalamalagueta';

const copy = {
  en: {
    title: 'See La Malagueta from Málaga Bay',
    description: 'Mundo Marino’s optional sailing catamaran trip leaves from Muelle Uno and follows the coast past La Malagueta. Walking the promenade and visiting the beach are free and require no booking.',
    button: 'Check sailing dates on Viator',
    disclosure: 'Affiliate link. This independent guide may earn a commission if you book through it.',
  },
  es: {
    title: 'La Malagueta desde la bahía de Málaga',
    description: 'El paseo opcional en catamarán a vela de Mundo Marino sale de Muelle Uno y bordea la costa frente a La Malagueta. Caminar por el paseo y visitar la playa es gratis y no requiere reserva.',
    button: 'Consulta las salidas en Viator',
    disclosure: 'Enlace de afiliado. Esta guía independiente puede recibir una comisión si reservas a través de él.',
  },
  zh: {
    title: '从马拉加湾看马拉盖塔海岸',
    description: 'Mundo Marino 的双体帆船观光从 Muelle Uno（一号码头）出发，沿马拉盖塔海岸航行。逛海滨步道和去海滩都免费，无需预约。帆船行程可自行选订。',
    button: '在 Viator 查看帆船班期',
    disclosure: '此为联盟链接。若通过此链接预订，本站可能获得佣金。',
  },
} satisfies Record<Locale, { title: string; description: string; button: string; disclosure: string }>;

export default function MuelleUnoSailing({ locale }: { locale: Locale }) {
  const { title, description, button, disclosure } = copy[locale];

  return (
    <aside aria-labelledby="muelle-uno-sailing-title" className="mt-8 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5 sm:p-6">
      <h2 id="muelle-uno-sailing-title" className="font-display text-2xl font-semibold text-[var(--text-primary)]">
        {title}
      </h2>
      <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">{description}</p>
      <p id="muelle-uno-sailing-disclosure" className="mb-3 mt-4 text-sm text-[var(--text-secondary)]">
        {disclosure}
      </p>
      <a
        href={bookingUrl}
        rel="sponsored noreferrer"
        aria-describedby="muelle-uno-sailing-disclosure"
        className="inline-flex min-h-[64px] w-full items-center justify-center rounded-full bg-water-800 px-5 py-3 text-center text-[18px] font-bold leading-tight text-white hover:bg-water-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)] sm:w-auto sm:min-w-[280px]"
      >
        {button}
      </a>
    </aside>
  );
}
