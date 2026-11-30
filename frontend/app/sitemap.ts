import type { MetadataRoute } from 'next'
import { siteOrigin } from '../src/config/site'

export const dynamic = 'force-static'

const spanishUrl = `${siteOrigin}/`
const englishUrl = `${siteOrigin}/en/`
const languageAlternates = {
  es: spanishUrl,
  en: englishUrl,
  'x-default': spanishUrl,
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: spanishUrl,
      alternates: { languages: languageAlternates },
    },
    {
      url: englishUrl,
      alternates: { languages: languageAlternates },
    },
  ]
}
