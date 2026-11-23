import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ExploreCards from '@/components/ExploreCards';
import { admissionLabels, exploreLinks, exploreTitle, guideLabels, labels, mapLink, places, walkingLink } from '@/data/explore';
import { districtDetails, publishedHours, visitorLabels } from '@/data/visit-info';
import { routing, type Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = places.find((item) => item.slug === slug);
  if (!place || !routing.locales.includes(locale)) notFound();
  const route = (language: Locale) => `/${language}/explore/${slug}`;
  const [title, description] = place.text[locale];
  return {
    title: `${title} | Alcazaba de Almería`,
    description,
    alternates: {
      canonical: route(locale),
      languages: { en: route('en'), es: route('es'), zh: route('zh'), 'x-default': route('en') },
    },
    openGraph: { title, description, url: route(locale), images: place.image ? [place.image] : [] },
    twitter: { card: 'summary_large_image', title, description, images: place.image ? [place.image] : [] },
  };
}

export default async function ExplorePlace({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find((item) => item.slug === slug);
  if (!place || !routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);
  const [home, , info, address, , , travel, reviews, reviewText, openMap, source, nearby, from] = labels[locale];
  const [title, intro, look, access, transport, manager] = place.text[locale];
  const map = mapLink(place.text.es[0], place.address);
  const { history, photo: photoTip, question, answer, tip } = place.guide[locale];
  const guide = guideLabels[locale];
  const visitor = visitorLabels[locale];
  const [district, lodging] = districtDetails(place.area, locale);
  const hours = publishedHours(place.schedule, locale);
  const arrival = `${from} ${transport}`;
  const admissions = admissionLabels[locale];
  const admission = place.admission && admissions[place.admission as keyof typeof admissions];
  const visitInfo = <a href={place.visitSource} className="underline" style={{ color: 'var(--accent)' }}>{source} ↗</a>;
  const officialInfo = <a href={place.source} className="underline" style={{ color: 'var(--accent)' }}>{source} ↗</a>;
  const nextStop = places.find((item) => item.slug === place.nextStop);
  const { photo, bus, directions: directionsLabel } = exploreLinks[locale];
  const areaPlaces = places.filter((item) => item.area === place.area);
  const position = areaPlaces.findIndex((item) => item.slug === slug);
  const related = [...areaPlaces.slice(position + 1), ...areaPlaces.slice(0, position)].slice(0, 3);

  return (
    <>
      <Header />
      <main className="attraction-guide">
        <section className="attraction-hero relative flex items-end overflow-hidden bg-nature-800 text-white">
          {place.image && <img src={place.image} alt={title} className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />}
          <div className="attraction-hero-shade absolute inset-0" />
          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-28 pb-12 sm:px-6 sm:pb-20">
            <nav aria-label={exploreTitle[locale]} className="mb-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/85">
              <Link href={`/${locale}`} className="underline">{home}</Link>
              <Link href={`/${locale}#nearby`} className="underline">{exploreTitle[locale]}</Link>
            </nav>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">{title}</h1>
            <p className="mt-4 max-w-2xl text-lg font-light text-white/90 sm:text-xl">{intro}</p>
            <div className="mt-7 flex flex-wrap gap-2.5 text-sm sm:gap-4">
              <a className="attraction-hero-link" href={map}>{openMap} ↗</a>
              <a className="attraction-hero-link" href="#opening-hours">{visitor.hours}</a>
              <a className="attraction-hero-link" href="#visitor-reviews">{visitor.rates}</a>
            </div>
          </div>
        </section>
        <div className="attraction-sections mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
          <section className="attraction-panel attraction-about p-6 sm:p-8">
            <h2 className="mb-3 text-3xl font-semibold">{guide.about.replace('{place}', title)}</h2>
            <p className="font-medium leading-relaxed">{manager}</p>
            <p className="mt-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{intro}</p>
          </section>
          <section aria-labelledby="explore-intro">
            <h2 id="explore-intro" className="mb-3 text-3xl font-semibold">{visitor.introduction}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="attraction-panel p-5 sm:p-6">
                <h3 className="mb-2 text-xl font-semibold">{visitor.tips}</h3>
                <p className="leading-relaxed">{tip}</p>
              </div>
              <div className="attraction-panel p-5 sm:p-6">
                <h3 className="mb-2 text-xl font-semibold">{visitor.features}</h3>
                <p className="leading-relaxed">{look}</p>
              </div>
            </div>
          </section>
          <section id="visitor-info" className="scroll-mt-20">
            <h2 className="mb-4 text-3xl font-semibold">{info}</h2>
            <dl className="attraction-panel divide-y">
              {[
                [visitor.category, place.category[locale]],
                [visitor.district, district],
                [address, <a key="map" href={map} className="underline">{place.address}, Almería</a>],
                [visitor.operator, manager],
                [visitor.hours, <a key="hours" href="#opening-hours" className="underline">{hours || access}</a>],
                [visitor.tickets, <a key="fee" href="#admission" className="underline">{admission || visitor.ticketNote}</a>],
              ].map(([heading, value], index) => (
                <div key={index} className="grid gap-2 p-5 sm:grid-cols-[12rem_1fr]" style={{ borderColor: 'var(--border-color)' }}>
                  <dt className="font-semibold">{heading}</dt><dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <div className="grid gap-5 sm:grid-cols-2">
            <section id="opening-hours" className="attraction-panel scroll-mt-20 p-5 sm:p-6">
              <h2 className="mb-3 text-2xl font-semibold">{visitor.hours}</h2>
              <p className="leading-relaxed">{hours || access}</p>
              {hours && <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>{visitor.verify}</p>}
              <p className="mt-3">{visitInfo}</p>
            </section>
            <section id="admission" className="attraction-panel scroll-mt-20 p-5 sm:p-6">
              <h2 className="mb-3 text-2xl font-semibold">{visitor.tickets}</h2>
              <p className="leading-relaxed">{admission || visitor.ticketNote}</p>
              <p className="mt-3">{visitInfo}</p>
            </section>
          </div>
          <section id="visitor-transport">
            <h2 className="mb-3 text-3xl font-semibold">{travel}</h2>
            <p className="leading-relaxed">{arrival}</p>
            <div className="mt-4 flex flex-wrap gap-5 text-sm" style={{ color: 'var(--accent)' }}>
              <a className="underline" href={map}>{directionsLabel} ↗</a>
              <a className="underline" href="https://www.almeriaciudad.es/autobuses-urbanos">{bus} ↗</a>
              {place.officialMap && <a className="underline" href={place.officialMap}>{guide.arrival} · {openMap} ↗</a>}
            </div>
          </section>
          <section id="visitor-highlights" className="scroll-mt-20">
            <h2 className="mb-3 text-3xl font-semibold">{visitor.heritage}</h2>
            <p className="leading-relaxed">{history}</p>
          </section>
          <section className="attraction-panel attraction-tint p-6 sm:p-8">
            <h2 className="mb-4 text-3xl font-semibold">{nextStop ? guide.walking : guide.route}</h2>
            <ol className="list-decimal space-y-3 pl-5 leading-relaxed">
              <li>{arrival}</li>
              <li><a href="#visitor-highlights" className="underline" style={{ color: 'var(--accent)' }}>{guide.stop}</a></li>
              {nextStop && (
                <li>
                  {guide.next}{' '}
                  <Link href={`/${locale}/explore/${nextStop.slug}`} className="underline" style={{ color: 'var(--accent)' }}>{nextStop.text[locale][0]}</Link>
                  <a href={walkingLink(place, nextStop)} className="ml-2 underline" style={{ color: 'var(--accent)' }}>{guide.walkMap} ↗</a>
                </li>
              )}
            </ol>
          </section>
          <section>
            <h2 className="mb-3 text-3xl font-semibold">{visitor.notes}</h2>
            <p className="leading-relaxed">{access}</p>
          </section>
          <section>
            <h2 className="mb-3 text-3xl font-semibold">{guide.photo}</h2>
            <p className="leading-relaxed">{photoTip}</p>
            <figure className="attraction-panel mt-5 overflow-hidden">
              <img src={place.image} alt={title} className="max-h-[32rem] w-full object-contain" loading="lazy" />
              <figcaption className="px-4 py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                {title} · <a className="underline" href={place.photoSource}>{photo}</a>
              </figcaption>
            </figure>
          </section>
          <section>
            <h2 className="mb-4 text-3xl font-semibold">{guide.faq}</h2>
            <details className="attraction-panel p-5 sm:p-6">
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="mt-3 leading-relaxed">{answer}</p>
            </details>
          </section>
          <section id="visitor-lodging" className="attraction-panel attraction-tint p-6 sm:p-8">
            <h2 className="mb-3 text-2xl font-semibold">{visitor.stay}</h2>
            <p className="leading-relaxed">{lodging}</p>
          </section>
          <section id="visitor-reviews" className="attraction-panel scroll-mt-20 p-6 sm:p-8">
            <h2 className="mb-3 text-2xl font-semibold">{reviews}</h2>
            <p>{reviewText}</p>
            <a href={map} className="mt-3 inline-block underline" style={{ color: 'var(--accent)' }}>{openMap} ↗</a>
          </section>
          <section id="visitor-map" className="attraction-panel p-6 sm:p-8">
            <h2 className="mb-3 text-2xl font-semibold">{visitor.location}</h2>
            <p>{place.address}, Almería</p>
            <div className="mt-4 flex flex-wrap gap-5 text-sm" style={{ color: 'var(--accent)' }}>
              <a href={map} className="attraction-map-button">{directionsLabel} ↗</a>
              {officialInfo}
            </div>
          </section>
          <section>
            <h2 className="mb-5 text-3xl font-semibold">{nearby}</h2>
            <ExploreCards locale={locale} items={related} />
            <details className="mt-5 rounded-xl border p-5" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
              <summary className="cursor-pointer font-semibold">{visitor.all}</summary>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                {['old', 'center', 'coast', 'east'].map((area) => (
                  <div key={area}>
                    <h3 className="mb-2 font-semibold">{districtDetails(area, locale)[0]}</h3>
                    <ul className="space-y-2 text-sm">
                      {places.filter((item) => item.area === area && item.slug !== slug).map((item) => (
                        <li key={item.slug}>
                          <Link href={`/${locale}/explore/${item.slug}`} className="underline" style={{ color: 'var(--accent)' }}>{item.text[locale][0]}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
