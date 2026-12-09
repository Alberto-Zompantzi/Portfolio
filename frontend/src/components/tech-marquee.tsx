'use client'

import { useEffect, useState } from 'react'
import { technologyIcons } from '../data/technology-icons'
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

const technologyGroups = {
  es: [
    {
      title: 'Interfaces',
      values: [
        'React 18/19',
        'TypeScript',
        'JavaScript ES6+',
        'Next.js',
        'Vite',
        'React Router',
        'Zustand',
        'i18next',
        'Material UI',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'SEO (Helmet)',
        'Stripe.js',
      ],
    },
    {
      title: 'Servicios',
      values: [
        'Java 17/21',
        'Spring Boot',
        'Spring Data JPA',
        'Hibernate/JPA',
        'Apache POI',
        'Python',
        'FastAPI',
        'Pydantic',
      ],
    },
    { title: 'APIs', values: ['REST', 'OpenAPI', 'Swagger', 'Fetch API'] },
    {
      title: 'Inteligencia artificial',
      values: [
        'LangChain',
        'LangGraph',
        'RAG',
        'Google Gemini',
        'FAISS',
        'Streamlit',
      ],
    },
    { title: 'Datos', values: ['PostgreSQL', 'MongoDB', 'SQL'] },
    {
      title: 'Infraestructura',
      values: [
        'Docker',
        'Docker Compose',
        'Cloudflare Pages',
        'Oracle Cloud Infrastructure',
        'AWS',
        'Render',
        'Vercel',
      ],
    },
    {
      title: 'Automatización e integraciones',
      values: ['n8n', 'EmailJS', 'Human-in-the-loop'],
    },
    {
      title: 'Calidad y herramientas',
      values: ['JUnit 5', 'Mockito', 'Git', 'GitHub', 'Linux', 'Bash'],
    },
  ],
  en: [
    {
      title: 'Interfaces',
      values: [
        'React 18/19',
        'TypeScript',
        'JavaScript ES6+',
        'Next.js',
        'Vite',
        'React Router',
        'Zustand',
        'i18next',
        'Material UI',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'SEO (Helmet)',
        'Stripe.js',
      ],
    },
    {
      title: 'Services',
      values: [
        'Java 17/21',
        'Spring Boot',
        'Spring Data JPA',
        'Hibernate/JPA',
        'Apache POI',
        'Python',
        'FastAPI',
        'Pydantic',
      ],
    },
    { title: 'APIs', values: ['REST', 'OpenAPI', 'Swagger', 'Fetch API'] },
    {
      title: 'Artificial intelligence',
      values: [
        'LangChain',
        'LangGraph',
        'RAG',
        'Google Gemini',
        'FAISS',
        'Streamlit',
      ],
    },
    { title: 'Data', values: ['PostgreSQL', 'MongoDB', 'SQL'] },
    {
      title: 'Infrastructure',
      values: [
        'Docker',
        'Docker Compose',
        'Cloudflare Pages',
        'Oracle Cloud Infrastructure',
        'AWS',
        'Render',
        'Vercel',
      ],
    },
    {
      title: 'Automation and integrations',
      values: ['n8n', 'EmailJS', 'Human-in-the-loop'],
    },
    {
      title: 'Quality and tools',
      values: ['JUnit 5', 'Mockito', 'Git', 'GitHub', 'Linux', 'Bash'],
    },
  ],
} as const

const copy = {
  es: {
    title: 'Tecnologías',
    list: 'Tecnologías utilizadas en proyectos',
    pause: 'Pausar movimiento',
    resume: 'Reanudar movimiento',
    stackNote: 'Tecnologías de mi CV y mis proyectos.',
  },
  en: {
    title: 'Technologies',
    list: 'Technologies used across projects',
    pause: 'Pause motion',
    resume: 'Resume motion',
    stackNote: 'Technologies from my resume and projects.',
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
    <section className={styles.section} aria-label={text.list}>
      {motionAllowed && (
        <button
          aria-pressed={paused}
          aria-label={paused ? text.resume : text.pause}
          className={styles.motionButton}
          onClick={() => setPaused((current) => !current)}
          type="button"
        >
          {paused ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m8 5 11 7-11 7z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5v14M15 5v14" />
            </svg>
          )}
        </button>
      )}
      <div className={marqueeClass}>
        <div className={styles.track}>
          <TechnologyList />
          {motionAllowed && <TechnologyList decorative />}
        </div>
      </div>
    </section>
  )
}

export function TechStackSection({ locale }: { locale: 'es' | 'en' }) {
  const title =
    locale === 'es' ? 'Tecnologías que utilizo' : 'Technologies I use'
  const groupList = technologyGroups[locale]

  return (
    <section
      className={styles.stackSection}
      id="stack"
      aria-labelledby="stack-title"
    >
      <header className={styles.stackHeading}>
        <span className="kicker">
          {locale === 'es' ? 'Habilidades' : 'Skills'}
        </span>
        <h2 id="stack-title">{title}</h2>
      </header>
      <ul className={styles.stackGroups}>
        {groupList.map((group) => (
          <li className={styles.stackGroup} key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.values.map((value) => {
                const icon = technologyIcons[value]
                return (
                  <li key={value}>
                    {icon && (
                      // biome-ignore lint/performance/noImgElement: these local, decorative technology icons are served directly beside their searchable text labels.
                      <img
                        alt=""
                        data-monochrome={
                          value === 'Render' || value === 'EmailJS'
                            ? 'true'
                            : undefined
                        }
                        height="28"
                        loading="lazy"
                        src={`/icons/${icon}`}
                        width="28"
                      />
                    )}
                    <span>{value}</span>
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ul>
      <p className={styles.stackNote}>{copy[locale].stackNote}</p>
    </section>
  )
}
