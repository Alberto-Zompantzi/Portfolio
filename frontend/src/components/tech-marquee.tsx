'use client'

import { useEffect, useState } from 'react'
import styles from './tech-marquee.module.css'

const technologies = [
  { name: 'React', icon: 'react-original.svg' },
  { name: 'TypeScript', icon: 'typescript-original.svg' },
  { name: 'Next.js', icon: 'nextjs-original.svg' },
  { name: 'Java', icon: 'java-original.svg' },
  { name: 'Spring Boot', icon: 'spring-original.svg' },
  { name: 'PostgreSQL', icon: 'postgresql-original.svg' },
  { name: 'Python', icon: 'python-original.svg' },
  { name: 'Docker', icon: 'docker-original.svg' },
  { name: 'Cloudflare', icon: 'cloudflare-original.svg' },
] as const

const copy = {
  es: {
    title: 'Tecnologías',
    list: 'Tecnologías utilizadas en proyectos',
    pause: 'Pausar movimiento',
    resume: 'Reanudar movimiento',
  },
  en: {
    title: 'Technologies',
    list: 'Technologies used across projects',
    pause: 'Pause motion',
    resume: 'Resume motion',
  },
} as const

function TechnologyList({ decorative = false }: { decorative?: boolean }) {
  return (
    <ul aria-hidden={decorative || undefined}>
      {technologies.map((technology) => (
        <li key={technology.name}>
          {/* biome-ignore lint/performance/noImgElement: local SVG marks are served directly and remain decorative beside their searchable text names. */}
          <img
            alt=""
            height="32"
            loading="lazy"
            src={`/icons/devicon-v2.16.0/${technology.icon}`}
            width="32"
          />
          <span>{technology.name}</span>
        </li>
      ))}
    </ul>
  )
}

export function TechMarquee({ locale }: { locale: 'es' | 'en' }) {
  const text = copy[locale]
  const [motionAllowed, setMotionAllowed] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarsePointer = window.matchMedia('(pointer: coarse)')
    const updateMotion = () => {
      setMotionAllowed(!reducedMotion.matches && !coarsePointer.matches)
    }

    updateMotion()
    reducedMotion.addEventListener('change', updateMotion)
    coarsePointer.addEventListener('change', updateMotion)

    return () => {
      reducedMotion.removeEventListener('change', updateMotion)
      coarsePointer.removeEventListener('change', updateMotion)
    }
  }, [])

  const marqueeClass = [
    styles.marquee,
    motionAllowed && styles.marqueeMotion,
    paused && styles.marqueePaused,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section
      className={styles.section}
      id="stack"
      aria-labelledby="technologies-title"
    >
      <div className={styles.heading}>
        <h2 id="technologies-title">
          <span aria-hidden="true">🧰</span> {text.title}
        </h2>
        {motionAllowed && (
          <button
            aria-pressed={paused}
            className={styles.motionButton}
            onClick={() => setPaused((current) => !current)}
            type="button"
          >
            {paused ? text.resume : text.pause}
          </button>
        )}
      </div>
      <div className={marqueeClass}>
        <div className={styles.track}>
          <TechnologyList />
          {motionAllowed && <TechnologyList decorative />}
        </div>
      </div>
    </section>
  )
}
