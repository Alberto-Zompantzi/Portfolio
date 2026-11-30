import { mediaCatalog } from '../config/media'
import type {
  LocalizedEducationEntry,
  LocalizedExperienceEntry,
  LocalizedProfileContent,
} from '../data/profile'
import { ContactForm } from './contact-form'
import { InteractiveBackdrop } from './interactive-backdrop'
import { ProjectCatalog } from './project-catalog'
import { TechMarquee } from './tech-marquee'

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
    greeting: 'Hola, soy',
    experienceTitle: 'Experiencia',
    educationTitle: 'Formación',
    about: 'Sobre mí',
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
    greeting: 'Hello, I’m',
    experienceTitle: 'Experience',
    educationTitle: 'Education',
    about: 'About',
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
  const logo = mediaCatalog.assets.find((asset) => asset.id === 'logo')

  return (
    <div className="site-shell">
      <InteractiveBackdrop />
      <a className="skip-link" href="#main-content">
        {text.skip}
      </a>
      <header className="site-header">
        <a className="site-brand" href={locale === 'es' ? '/' : '/en'}>
          {logo && (
            // biome-ignore lint/performance/noImgElement: the verified ImageKit logo is served directly in the static shell.
            <img alt="" height="40" src={logo.url} width="40" />
          )}
          <span>Alberto Zompantzi</span>
        </a>
        <nav className="site-navigation" aria-label={text.navigation}>
          <a href="#profile-title">{text.about}</a>
          <a href="#experience">{text.experience}</a>
          <a href="#projects">{locale === 'es' ? 'Proyectos' : 'Projects'}</a>
          <a href="#stack">{text.stack}</a>
          <a href="#education">{text.education}</a>
          <a href="#contact">{text.contact}</a>
        </nav>
        <nav className="language-navigation" aria-label={text.language}>
          <a
            href="/"
            lang="es"
            hrefLang="es"
            aria-current={locale === 'es' ? 'page' : undefined}
          >
            Español
          </a>
          <a
            href="/en"
            lang="en"
            hrefLang="en"
            aria-current={locale === 'en' ? 'page' : undefined}
          >
            English
          </a>
        </nav>
      </header>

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
          className="content-section"
          id="experience"
          aria-labelledby="experience-title"
        >
          <h2 id="experience-title">
            <span aria-hidden="true">💼</span> {text.experienceTitle}
          </h2>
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

        <section
          className="content-section"
          id="education"
          aria-labelledby="education-title"
        >
          <h2 id="education-title">
            <span aria-hidden="true">🎓</span> {text.educationTitle}
          </h2>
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
        <p>
          {text.footer} <span>Alberto Zompantzi</span>
        </p>
        <a href="#profile-title">
          {locale === 'es' ? 'Volver al inicio' : 'Back to top'}
        </a>
      </footer>
    </div>
  )
}
