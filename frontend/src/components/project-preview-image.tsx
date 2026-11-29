'use client'

import { useState } from 'react'
import type { Locale, MediaAsset } from '../config/media'
import styles from './project-preview.module.css'

interface ProjectPreviewImageProps {
  asset: MediaAsset
  locale: Locale
}

const fallbackCopy: Record<Locale, string> = {
  es: 'Vista previa no disponible.',
  en: 'Project preview unavailable.',
}

function getFallbackCopy(value: unknown, locale: Locale) {
  if (typeof value === 'string') return value

  if (typeof value === 'object' && value !== null && locale in value) {
    const localizedValue = (value as Partial<Record<Locale, unknown>>)[locale]
    if (typeof localizedValue === 'string') return localizedValue
  }

  return fallbackCopy[locale]
}

export function ProjectPreviewImage({
  asset,
  locale,
}: ProjectPreviewImageProps) {
  const [failed, setFailed] = useState(false)
  const fallback = getFallbackCopy(asset.visualFallback, locale)

  if (failed) {
    return (
      <div
        className={styles.imageFallback}
        role="img"
        aria-label={`${asset.alt[locale]} ${fallback}`}
      >
        {fallback}
      </div>
    )
  }

  return (
    // biome-ignore lint/performance/noImgElement: use the verified ImageKit URL directly in static HTML and reserve the screenshot's display ratio in CSS.
    <img
      className={styles.image}
      src={asset.url}
      alt={asset.alt[locale]}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
