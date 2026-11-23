import Link from 'next/link';
import type { Locale } from '@/i18n/routing';
import { places } from '@/data/explore';

export default function ExploreCards({ locale, items }: { locale: Locale; items: typeof places }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((place) => (
        <Link key={place.slug} href={`/${locale}/explore/${place.slug}`} className="gallery-item block rounded-xl border" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)', boxShadow: 'var(--card-shadow)' }}>
          {place.image && <div className="overflow-hidden"><img src={place.image} alt={place.text[locale][0]} className="aspect-[16/9] w-full object-cover" loading="lazy" /></div>}
          <div className="p-5">
            <h3 className="text-xl font-semibold">{place.text[locale][0]}</h3>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>{place.text[locale][1]}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
