import type { Metadata } from 'next'
import { profile } from '../data/profile'
import { mediaCatalog } from './media'

export const siteOrigin = 'https://albertozompantzi-portfolio.pages.dev'

export function getPageMetadata(locale: 'es' | 'en'): Metadata {
  const route = locale === 'es' ? '/' : '/en/'
  const title =
    locale === 'es'
      ? 'Alberto Zompantzi | Ingeniero de Software Full-Stack'
      : 'Alberto Zompantzi | Full-Stack Software Engineer'
  const description = profile[locale].summary
  const logo = mediaCatalog.assets.find((asset) => asset.id === 'logo')
  const logoUrl = logo?.url

  return {
    metadataBase: new URL(siteOrigin),
    title,
    description,
    alternates: {
      canonical: route,
      languages: {
        es: '/',
        en: '/en/',
        'x-default': '/',
      },
    },
    openGraph: {
      type: 'website',
      url: route,
      siteName: 'Alberto Zompantzi',
      locale: locale === 'es' ? 'es_MX' : 'en_US',
      alternateLocale: [locale === 'es' ? 'en_US' : 'es_MX'],
      title,
      description,
      images: logoUrl
        ? [{ url: logoUrl, alt: logo?.alt[locale] ?? 'Alberto Zompantzi' }]
        : undefined,
    },
    twitter: {
      card: 'summary',
      title,
      description,
      images: logoUrl ? [logoUrl] : undefined,
    },
    icons: logoUrl
      ? { icon: [{ url: logoUrl, type: 'image/webp' }] }
      : undefined,
  }
}
