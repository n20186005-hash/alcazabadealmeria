import { setRequestLocale } from 'next-intl/server';
import { exploreTitle, labels, places } from '@/data/explore';
import type { Locale } from '@/i18n/routing';
import ExploreCards from '@/components/ExploreCards';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import InfoSection from '@/components/InfoSection';
import RouteSection from '@/components/RouteSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import HotelsSection from '@/components/HotelsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FaqSection from '@/components/FaqSection';
import MapEmbed from '@/components/MapEmbed';
import Footer from '@/components/Footer';
import StructuredData from '@/components/StructuredData';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <StructuredData locale={locale} />
      <Header />
      <main>
        <Hero />
        <Intro />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <InfoSection />
        <RouteSection />
        <PhotoSpotsSection />
        <Gallery />
        <HotelsSection />
        <Reviews />
        <FaqSection />
        <MapEmbed />
        <section id="nearby" className="section-padding scroll-mt-16" style={{ background: 'var(--bg-tertiary)' }}>
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-3 text-4xl font-semibold">{exploreTitle[locale]}</h2>
            <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>{labels[locale][14]}</p>
            <ExploreCards locale={locale} items={places} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
