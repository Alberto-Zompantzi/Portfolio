import { mediaCatalog } from '../config/media'
import type {
  LocalizedEducationEntry,
  LocalizedExperienceEntry,
  LocalizedProfileContent,
} from '../data/profile'
import { ContactForm } from './contact-form'
import { InteractiveBackdrop } from './interactive-backdrop'
import { ProjectCatalog } from './project-catalog'
import { SiteHeader } from './site-header'
import { TechMarquee, TechStackSection } from './tech-marquee'

interface ProfilePageProps {
  locale: 'es' | 'en'
  profile: LocalizedProfileContent
  experience: LocalizedExperienceEntry[]
  education: LocalizedEducationEntry[]
}

const copy = {
  es: {
    skip: 'Saltar al contenido',
    navigation: 'Navegación principal',
    language: 'Idioma',
    experience: 'Experiencia',
    education: 'Formación',
    experienceLabel: 'Trayectoria profesional',
    educationLabel: 'Trayectoria académica',
    footer: 'Portafolio profesional de',
    contact: 'Contacto',
    projectsAction: 'Ver proyectos',
    cvAction: 'Descargar CV en español',
    github: 'Perfil de Alberto Zompantzi en GitHub',
    greeting: 'Hola, soy',
    experienceTitle: 'Experiencia',
    educationTitle: 'Formación',
    about: 'Sobre mí',
    aboutTitle: 'Ingeniería para resolver problemas reales',
    aboutBody:
      'Desarrollo productos web que conectan interfaces, APIs y datos. Mi trayectoria incluye proyectos de comercio B2B, experiencias de reserva y herramientas de inteligencia artificial con revisión humana.',
    stack: 'Habilidades',
  },
  en: {
    skip: 'Skip to content',
    navigation: 'Main navigation',
    language: 'Language',
    experience: 'Experience',
    education: 'Education',
    experienceLabel: 'Professional experience',
    educationLabel: 'Education history',
    footer: 'Professional portfolio of',
    contact: 'Contact',
    projectsAction: 'View projects',
    cvAction: 'Download CV in Spanish',
    github: 'Alberto Zompantzi on GitHub',
    greeting: 'Hello, I’m',
    experienceTitle: 'Experience',
    educationTitle: 'Education',
    about: 'About',
    aboutTitle: 'Software built to solve real problems',
    aboutBody:
      'I build web products that connect interfaces, APIs, and data. My work includes B2B commerce, booking experiences, and artificial intelligence tools with human review.',
    stack: 'Skills',
  },
} as const

export function ProfilePage({
  locale,
  profile,
  experience,
  education,
}: ProfilePageProps) {
  const text = copy[locale]
  const portrait = mediaCatalog.assets.find((asset) => asset.id === 'profile')

  return (
    <div className="site-shell">
      <InteractiveBackdrop />
      <a className="skip-link" href="#main-content">
        {text.skip}
      </a>
      <SiteHeader locale={locale} />

      <main className="site-main" id="main-content">
        <section className="hero" aria-labelledby="profile-title">
          <div className="hero-copy">
            <p className="hero-greeting">
              <span aria-hidden="true">👋</span> {text.greeting}
            </p>
            <h1 id="profile-title">
              Alberto <span>Zompantzi</span>
            </h1>
            <p className="hero-role">{profile.headline}</p>
            <p className="hero-summary">{profile.summary}</p>
            <div className="hero-actions">
              <a className="primary-action" href="#projects">
                {text.projectsAction} <span aria-hidden="true">↘</span>
              </a>
              {locale === 'es' && (
                <a
                  className="secondary-action"
                  href={mediaCatalog.cv.url}
                  aria-label={mediaCatalog.cv.ariaLabel}
                >
                  {text.cvAction} <span aria-hidden="true">↓</span>
                </a>
              )}
            </div>
            <nav className="hero-social" aria-label="GitHub">
              <a
                href="https://github.com/Alberto-Zompantzi"
                aria-label={text.github}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.4-3.7 1.4a12.8 12.8 0 0 0-6.8 0C5.6 1.1 4.5 1.5 4.5 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3 8.7c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" />
                </svg>
                <span className="visually-hidden">{text.github}</span>
              </a>
            </nav>
          </div>
          {portrait && (
            <div className="hero-portrait">
              {/* biome-ignore lint/performance/noImgElement: the verified external portrait remains available in static HTML. */}
              <img
                src={portrait.url}
                alt={portrait.alt[locale]}
                height="420"
                width="336"
              />
            </div>
          )}
        </section>

        <TechMarquee locale={locale} />
        <section
          className="content-section about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <header className="section-head">
            <span className="kicker">{text.about}</span>
            <h2 id="about-title">{text.aboutTitle}</h2>
          </header>
          <div className="about-grid">
            <p className="about-lead">{profile.summary}</p>
            <p className="about-body">{text.aboutBody}</p>
          </div>
        </section>
        <section
          className="content-section"
          id="experience"
          aria-labelledby="experience-title"
        >
          <header className="section-head">
            <span className="kicker">{text.experience}</span>
            <h2 id="experience-title">{text.experienceTitle}</h2>
          </header>
          <ol className="timeline" aria-label={text.experienceLabel}>
            {experience.map((entry) => (
              <li key={`${entry.title}-${entry.organization ?? ''}`}>
                <article className="timeline-entry">
                  <h3>{entry.title}</h3>
                  {entry.organization && <p>{entry.organization}</p>}
                  {entry.period && <p>{entry.period}</p>}
                  <p>{entry.description}</p>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <ProjectCatalog locale={locale} />

        <TechStackSection locale={locale} />

        <section
          className="content-section"
          id="education"
          aria-labelledby="education-title"
        >
          <header className="section-head">
            <span className="kicker">{text.education}</span>
            <h2 id="education-title">{text.educationTitle}</h2>
          </header>
          <ol className="timeline" aria-label={text.educationLabel}>
            {education.map((entry) => (
              <li key={`${entry.title}-${entry.institution}`}>
                <article className="timeline-entry">
                  <h3>{entry.title}</h3>
                  <p>{entry.institution}</p>
                  {entry.period && <p>{entry.period}</p>}
                  <p>{entry.description}</p>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <ContactForm locale={locale} />
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <a className="logo" href={locale === 'es' ? '/' : '/en'}>
            <span className="logo-mark" aria-hidden="true">
              AZ
            </span>
            <span>Alberto Zompantzi</span>
          </a>
          <p>{profile.headline}</p>
          <a
            className="footer-social"
            href="https://github.com/Alberto-Zompantzi"
            aria-label={text.github}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.4-3.7 1.4a12.8 12.8 0 0 0-6.8 0C5.6 1.1 4.5 1.5 4.5 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3 8.7c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" />
            </svg>
            <span className="visually-hidden">GitHub</span>
          </a>
        </div>
        <nav className="footer-column" aria-label={text.navigation}>
          <h2>{locale === 'es' ? 'Secciones' : 'Sections'}</h2>
          <a href="#about">{text.about}</a>
          <a href="#experience">{text.experience}</a>
          <a href="#projects">{locale === 'es' ? 'Proyectos' : 'Projects'}</a>
        </nav>
        <nav className="footer-column" aria-label={text.stack}>
          <h2>{locale === 'es' ? 'Más' : 'More'}</h2>
          <a href="#stack">{text.stack}</a>
          <a href="#education">{text.education}</a>
          <a href="#contact">{text.contact}</a>
        </nav>
        <nav
          className="footer-column"
          aria-label={
            locale === 'es' ? 'Proyectos destacados' : 'Featured projects'
          }
        >
          <h2>{locale === 'es' ? 'Proyectos' : 'Projects'}</h2>
          <a href="#mediflow">MediFlow</a>
          <a href="#tzompcomer">Tzompcomer B2B</a>
          <a href="#finshield-ai">FinShield AI</a>
        </nav>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Alberto Zompantzi</p>
          <a href="#profile-title">
            {locale === 'es' ? 'Volver arriba' : 'Back to top'} ↑
          </a>
        </div>
      </footer>
    </div>
  )
}
