import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from './routing';

export async function legalMetadata(
  locale: string,
  slug: string,
  namespace: 'privacy' | 'terms' | 'cookieSettings',
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  const path = (language: string) => `/${language}/${slug}`;

  return {
    title: t('title'),
    alternates: {
      canonical: path(locale),
      languages: {
        ...Object.fromEntries(routing.locales.map((language) => [language, path(language)])),
        'x-default': path(routing.defaultLocale),
      },
    },
    openGraph: {
      title: t('title'),
      url: path(locale),
      locale: { zh: 'zh_CN', en: 'en_US', es: 'es_ES' }[locale],
    },
    twitter: { title: t('title') },
  };
}
