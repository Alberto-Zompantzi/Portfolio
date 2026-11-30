'use client'

import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import type { LocalizedExperienceEntry } from '../data/profile'
import styles from './experience-showcase.module.css'
import { SectionHeading } from './section-heading'

const copy = {
  es: {
    label: 'Experiencia',
    title: 'Dónde he trabajado',
    tabs: 'Experiencia profesional',
  },
  en: {
    label: 'Experience',
    title: 'Where I have worked',
    tabs: 'Professional experience',
  },
} as const

export function ExperienceShowcase({
  entries,
  locale,
}: {
  entries: LocalizedExperienceEntry[]
  locale: 'es' | 'en'
}) {
  const text = copy[locale]
  const [enhanced, setEnhanced] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  useEffect(() => setEnhanced(true), [])

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % entries.length
    else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + entries.length) % entries.length
    } else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = entries.length - 1
    else return

    event.preventDefault()
    setActiveIndex(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section
      className={styles.section}
      data-enhanced={enhanced}
      id="experience"
      aria-labelledby="experience-title"
    >
      <SectionHeading
        id="experience-title"
        label={text.label}
        title={text.title}
      />

      {enhanced && (
        <div className={styles.tabs} role="tablist" aria-label={text.tabs}>
          {entries.map((entry, index) => (
            <button
              aria-controls={`experience-panel-${index}`}
              aria-selected={activeIndex === index}
              className={styles.tab}
              id={`experience-tab-${index}`}
              key={entry.title}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => moveTab(event, index)}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              role="tab"
              tabIndex={activeIndex === index ? 0 : -1}
              type="button"
            >
              <span>{entry.organization ?? entry.title}</span>
              {entry.period && (
                <span className={styles.tabPeriod}>{entry.period}</span>
              )}
            </button>
          ))}
        </div>
      )}

      <div className={styles.panels}>
        {entries.map((entry, index) => (
          <article
            aria-labelledby={enhanced ? `experience-tab-${index}` : undefined}
            className={styles.panel}
            hidden={enhanced && activeIndex !== index}
            id={`experience-panel-${index}`}
            key={entry.title}
            role={enhanced ? 'tabpanel' : undefined}
            tabIndex={enhanced ? 0 : undefined}
          >
            <div className={styles.panelHeading}>
              <div>
                <h3>{entry.title}</h3>
                {entry.organization && (
                  <p className={styles.organization}>{entry.organization}</p>
                )}
              </div>
              {entry.period && <p className={styles.period}>{entry.period}</p>}
            </div>
            <p className={styles.description}>{entry.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
