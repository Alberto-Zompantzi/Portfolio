'use client'

import type { MouseEvent } from 'react'
import { useEffect, useState } from 'react'
import { mediaCatalog } from '../config/media'

type Locale = 'es' | 'en'

const labels = {
  es: {
    navigation: 'Navegación principal',
    language: 'Idioma',
    about: 'Sobre mí',
    experience: 'Experiencia',
    projects: 'Proyectos',
    stack: 'Habilidades',
    education: 'Formación',
    contact: 'Contacto',
    menu: 'Abrir navegación',
    closeMenu: 'Cerrar navegación',
    theme: 'Cambiar tema',
    cv: 'Descargar CV',
  },
  en: {
    navigation: 'Main navigation',
    language: 'Language',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    stack: 'Skills',
    education: 'Education',
    contact: 'Contact',
    menu: 'Open navigation',
    closeMenu: 'Close navigation',
    theme: 'Toggle theme',
    cv: 'Download CV',
  },
} as const

const sections = [
  'about',
  'experience',
  'projects',
  'stack',
  'education',
  'contact',
]

function NavigationLinks({
  locale,
  mobile = false,
  activeSection = '',
  onNavigate,
}: {
  locale: Locale
  mobile?: boolean
  activeSection?: string
  onNavigate?: (event: MouseEvent<HTMLAnchorElement>) => void
}) {
  const text = labels[locale]
  return (
    <ul className={mobile ? 'mobile-links' : undefined}>
      {sections.map((section) => (
        <li key={section}>
          <a
            href={`#${section}`}
            aria-current={activeSection === section ? 'location' : undefined}
            onClick={onNavigate}
          >
            {text[section as keyof typeof text]}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const text = labels[locale]
  const [activeSection, setActiveSection] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const cv = mediaCatalog.cv

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const targets = sections
      .map((section) => document.getElementById(section))
      .filter((target): target is HTMLElement => target !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) => right.intersectionRatio - left.intersectionRatio,
          )[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-28% 0px -62% 0px', threshold: [0, 0.2, 0.5, 0.8] },
    )
    targets.forEach((target) => {
      observer.observe(target)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="navbar" id="navbar">
      <div className="container nav-inner">
        <a className="logo" href={locale === 'es' ? '/' : '/en'}>
          <span className="logo-mark" aria-hidden="true">
            AZ
          </span>
          <span className="logo-text">Alberto Zompantzi</span>
        </a>
        <nav className="nav-links" aria-label={text.navigation}>
          <NavigationLinks locale={locale} activeSection={activeSection} />
        </nav>
        <div className="nav-actions">
          <nav className="language-navigation" aria-label={text.language}>
            <a
              href="/"
              lang="es"
              hrefLang="es"
              aria-current={locale === 'es' ? 'page' : undefined}
            >
              ES
            </a>
            <a
              href="/en/"
              lang="en"
              hrefLang="en"
              aria-current={locale === 'en' ? 'page' : undefined}
            >
              EN
            </a>
          </nav>
          <button
            className="icon-btn theme-btn"
            type="button"
            aria-label={text.theme}
            onClick={() => {
              const root = document.documentElement
              const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark'
              root.dataset.theme = nextTheme
              try {
                window.localStorage.setItem('theme', nextTheme)
              } catch {}
            }}
          >
            <svg className="i-sun" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg className="i-moon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>
          {locale === 'es' && (
            <a
              className="btn btn-primary btn-sm nav-cv"
              href={cv.url}
              aria-label={cv.ariaLabel}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 20h14" />
              </svg>
              <span>CV</span>
            </a>
          )}
          <details
            className="mobile-menu"
            onToggle={(event) => setMenuOpen(event.currentTarget.open)}
          >
            <summary
              className="icon-btn menu-btn"
              aria-label={menuOpen ? text.closeMenu : text.menu}
            >
              <svg className="i-menu" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <svg className="i-close" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </summary>
            <nav aria-label={text.navigation}>
              <NavigationLinks
                locale={locale}
                mobile
                activeSection={activeSection}
                onNavigate={(event) => {
                  event.currentTarget
                    .closest('details')
                    ?.removeAttribute('open')
                }}
              />
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
