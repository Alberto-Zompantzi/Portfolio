'use client'

import type { MouseEvent } from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { mediaCatalog } from '../config/media'
import { type Project, projects } from '../data/projects'
import styles from './project-catalog.module.css'
import { ProjectPermalinkButton } from './project-permalink-button'
import previewStyles from './project-preview.module.css'
import { ProjectPreviewImage } from './project-preview-image'

type Locale = 'es' | 'en'
type StackTag =
  | 'frontend_ui'
  | 'backend_api'
  | 'ai_rag'
  | 'data_storage'
  | 'cloud_devops'
  | 'automation_integrations'
type RoleTag =
  | 'frontend_development'
  | 'backend_development'
  | 'full_stack_development'
  | 'ai_rag_engineering'
  | 'qa_testing'
  | 'project_leadership_management'
  | 'ui_ux_seo'
  | 'cloud_devops_deployment'
  | 'workflow_automation_integration'

const filters: {
  stack: { value: StackTag; es: string; en: string }[]
  role: { value: RoleTag; es: string; en: string }[]
} = {
  stack: [
    { value: 'frontend_ui', es: 'Frontend e interfaz', en: 'Frontend and UI' },
    { value: 'backend_api', es: 'Backend y API', en: 'Backend and APIs' },
    { value: 'ai_rag', es: 'IA y RAG', en: 'AI and RAG' },
    {
      value: 'data_storage',
      es: 'Datos y almacenamiento',
      en: 'Data and storage',
    },
    { value: 'cloud_devops', es: 'Cloud y DevOps', en: 'Cloud and DevOps' },
    {
      value: 'automation_integrations',
      es: 'Automatización e integraciones',
      en: 'Automation and integrations',
    },
  ],
  role: [
    {
      value: 'frontend_development',
      es: 'Desarrollo frontend',
      en: 'Frontend development',
    },
    {
      value: 'backend_development',
      es: 'Desarrollo backend',
      en: 'Backend development',
    },
    {
      value: 'full_stack_development',
      es: 'Desarrollo full stack',
      en: 'Full-stack development',
    },
    {
      value: 'ai_rag_engineering',
      es: 'Ingeniería de IA y RAG',
      en: 'AI and RAG engineering',
    },
    { value: 'qa_testing', es: 'Pruebas de calidad', en: 'Quality testing' },
    {
      value: 'project_leadership_management',
      es: 'Liderazgo y gestión de proyectos',
      en: 'Project leadership and management',
    },
    { value: 'ui_ux_seo', es: 'UI, UX y SEO', en: 'UI, UX, and SEO' },
    {
      value: 'cloud_devops_deployment',
      es: 'Cloud, DevOps y despliegue',
      en: 'Cloud, DevOps, and deployment',
    },
    {
      value: 'workflow_automation_integration',
      es: 'Automatización e integración de flujos',
      en: 'Workflow automation and integration',
    },
  ],
}

const projectOrder = [
  'mediflow',
  'tzompcomer',
  'divertikids',
  'finshield-ai',
  'automatizacion-n8n',
  'sunnyside-boutique',
  'casa-zompantzi',
]

const technologyIcons: Record<string, string> = {
  'React 19': 'react-original.svg',
  React: 'react-original.svg',
  TypeScript: 'typescript-original.svg',
  'Material UI': 'materialui-original.svg',
  'React Router': 'reactrouter-original.svg',
  'Java 17': 'java-original.svg',
  'Java 21': 'java-original.svg',
  Java: 'java-original.svg',
  'Spring Boot 3.3': 'spring-original.svg',
  'Spring Boot': 'spring-original.svg',
  'Spring Data JPA': 'spring-original.svg',
  'Hibernate/JPA': 'hibernate-original.svg',
  PostgreSQL: 'postgresql-original.svg',
  Python: 'python-original.svg',
  Docker: 'docker-original.svg',
  Vite: 'vitejs-original.svg',
  JavaScript: 'javascript-original.svg',
  CSS: 'css3-original.svg',
  HTML: 'html5-original.svg',
  MongoDB: 'mongodb-original.svg',
  'Tailwind CSS': 'tailwindcss-original.svg',
  GitHub: 'github-original.svg',
  Git: 'git-original.svg',
  Linux: 'linux-original.svg',
  'JUnit 5': 'junit-original.svg',
  'Google Gemini': 'google-original.svg',
  Streamlit: 'streamlit-original.svg',
  FastAPI: 'fastapi-original.svg',
  'Oracle Cloud Infrastructure': 'oracle-original.svg',
}

const copy = {
  es: {
    category: 'Proyectos',
    title: 'Proyectos',
    filters: 'Filtrar proyectos',
    stack: 'Tecnología',
    role: 'Rol',
    all: 'Todos',
    showing: (count: number) => `${count} proyectos`,
    empty: 'No hay proyectos que coincidan con estos filtros.',
    reset: 'Limpiar filtros',
    summary: 'Resumen',
    problem: 'Problema',
    solution: 'Solución',
    architecture: 'Arquitectura',
    flowOrDiagram: 'Flujo o diagrama',
    technicalChallenges: 'Retos técnicos',
    results: 'Resultados',
    stackDetails: 'Stack',
    roleDetails: 'Rol',
    repository: 'Repositorio público',
    production: 'Sitio en producción',
    fullDetails: 'Ver ficha completa',
    close: 'Cerrar ficha',
    dialog: (title: string) => `Ficha de ${title}`,
  },
  en: {
    category: 'Projects',
    title: 'Projects',
    filters: 'Filter projects',
    stack: 'Technology',
    role: 'Role',
    all: 'All',
    showing: (count: number) => `${count} projects`,
    empty: 'No projects match these filters.',
    reset: 'Clear filters',
    summary: 'Overview',
    problem: 'Problem',
    solution: 'Solution',
    architecture: 'Architecture',
    flowOrDiagram: 'Flow or diagram',
    technicalChallenges: 'Technical challenges',
    results: 'Results',
    stackDetails: 'Stack',
    roleDetails: 'Role',
    repository: 'Public repository',
    production: 'Live website',
    fullDetails: 'View full details',
    close: 'Close details',
    dialog: (title: string) => `${title} details`,
  },
} as const

function ProjectFacts({
  project,
  locale,
}: {
  project: Project
  locale: Locale
}) {
  const text = copy[locale]
  const content = project.locales[locale]

  return (
    <dl className={styles.facts}>
      <dt>{text.summary}</dt>
      <dd>{content.summary}</dd>
      <dt>{text.problem}</dt>
      <dd>{content.problem}</dd>
      <dt>{text.solution}</dt>
      <dd>{content.solution}</dd>
      <dt>{text.stackDetails}</dt>
      <dd>
        <ul className={styles.stackTechnologies}>
          {content.stackTechnologies.map((technology) => {
            const icon = technologyIcons[technology]

            return (
              <li key={technology}>
                {icon && (
                  // biome-ignore lint/performance/noImgElement: local Devicon SVGs are decorative beside their readable technology names.
                  <img
                    alt=""
                    height="24"
                    loading="lazy"
                    src={`/icons/devicon-v2.16.0/${icon}`}
                    width="24"
                  />
                )}
                <span>{technology}</span>
              </li>
            )
          })}
        </ul>
      </dd>
      <dt>{text.roleDetails}</dt>
      <dd>{content.roleDescription}</dd>
      {content.architecture && (
        <>
          <dt>{text.architecture}</dt>
          <dd>{content.architecture}</dd>
        </>
      )}
      {content.flowOrDiagram && (
        <>
          <dt>{text.flowOrDiagram}</dt>
          <dd>{content.flowOrDiagram}</dd>
        </>
      )}
      {content.technicalChallenges && (
        <>
          <dt>{text.technicalChallenges}</dt>
          <dd>{content.technicalChallenges}</dd>
        </>
      )}
      {content.results && (
        <>
          <dt>{text.results}</dt>
          <dd>{content.results}</dd>
        </>
      )}
    </dl>
  )
}

function ProjectLinks({
  project,
  locale,
}: {
  project: Project
  locale: Locale
}) {
  const text = copy[locale]
  if (!project.repoUrl && !project.liveUrl) return null

  return (
    <ul className={styles.links}>
      {project.repoUrl && (
        <li>
          <a href={project.repoUrl}>{text.repository}</a>
        </li>
      )}
      {project.liveUrl && (
        <li>
          <a href={project.liveUrl}>{text.production}</a>
        </li>
      )}
    </ul>
  )
}

export function ProjectCatalog({ locale }: { locale: Locale }) {
  const text = copy[locale]
  const [enhanced, setEnhanced] = useState(false)
  const [stack, setStack] = useState<'all' | StackTag>('all')
  const [role, setRole] = useState<'all' | RoleTag>('all')
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => setEnhanced(true), [])

  const visibleProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          (stack === 'all' || project.stackTags.includes(stack)) &&
          (role === 'all' || project.roleTags.includes(role)),
      ),
    [role, stack],
  )

  function openProject(event: MouseEvent<HTMLAnchorElement>, project: Project) {
    if (!enhanced || !dialogRef.current) return
    event.preventDefault()
    openerRef.current = event.currentTarget
    setActiveProject(project)
    dialogRef.current.showModal()
  }

  function restoreFocus() {
    setActiveProject(null)
    openerRef.current?.focus()
    openerRef.current = null
  }

  const activeMedia = activeProject?.mediaId
    ? mediaCatalog.assets.find((asset) => asset.id === activeProject.mediaId)
    : undefined

  return (
    <section
      className={styles.section}
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className={styles.sectionHeading}>
        <span className="kicker">{text.category}</span>
        <h2 id="projects-title">{text.title}</h2>
      </div>

      {enhanced && (
        <div className={styles.filterPanel}>
          <fieldset className={styles.filters}>
            <legend>{text.filters}</legend>
            <label>
              {text.stack}
              <select
                value={stack}
                onChange={(event) =>
                  setStack(event.currentTarget.value as 'all' | StackTag)
                }
              >
                <option value="all">{text.all}</option>
                {filters.stack.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option[locale]}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {text.role}
              <select
                value={role}
                onChange={(event) =>
                  setRole(event.currentTarget.value as 'all' | RoleTag)
                }
              >
                <option value="all">{text.all}</option>
                {filters.role.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option[locale]}
                  </option>
                ))}
              </select>
            </label>
            <button
              className={styles.resetButton}
              disabled={stack === 'all' && role === 'all'}
              onClick={() => {
                setStack('all')
                setRole('all')
              }}
              type="button"
            >
              {text.reset}
            </button>
          </fieldset>
          <p className={styles.resultCount} aria-live="polite">
            {text.showing(visibleProjects.length)}
          </p>
        </div>
      )}

      {enhanced && visibleProjects.length === 0 && (
        <p className={styles.emptyState} role="status">
          {text.empty}
        </p>
      )}

      <div className={styles.grid}>
        {[...projects]
          .sort(
            (left, right) =>
              projectOrder.indexOf(left.slug) -
              projectOrder.indexOf(right.slug),
          )
          .map((project) => {
            const content = project.locales[locale]
            const media = project.mediaId
              ? mediaCatalog.assets.find(
                  (asset) => asset.id === project.mediaId,
                )
              : undefined
            const matches = visibleProjects.includes(project)

            return (
              <article
                className={styles.project}
                hidden={enhanced && !matches}
                key={project.slug}
              >
                <div className={styles.projectIntro}>
                  {media && (
                    <figure
                      className={`${previewStyles.projectPreview} ${project.slug === 'automatizacion-n8n' ? previewStyles.n8nPreview : ''}`}
                    >
                      <ProjectPreviewImage asset={media} locale={locale} />
                    </figure>
                  )}
                  <div className={styles.projectCopy}>
                    <h3 id={`${project.slug}-title`}>{content.title}</h3>
                    <p>{content.summary}</p>
                    <ul className={styles.projectTags} aria-label={text.stack}>
                      {project.stackTags.map((tag) => {
                        const option = filters.stack.find(
                          (entry) => entry.value === (tag as StackTag),
                        )
                        return option ? (
                          <li key={tag}>{option[locale]}</li>
                        ) : null
                      })}
                    </ul>
                    <a
                      className={styles.detailLink}
                      href={`#${project.slug}`}
                      onClick={(event) => openProject(event, project)}
                    >
                      {text.fullDetails} <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>

                <section
                  className={styles.details}
                  id={project.slug}
                  aria-labelledby={`${project.slug}-title`}
                >
                  <ProjectFacts project={project} locale={locale} />
                  <ProjectLinks project={project} locale={locale} />
                  <ProjectPermalinkButton slug={project.slug} locale={locale} />
                </section>
              </article>
            )
          })}
      </div>

      <dialog
        aria-labelledby="project-dialog-title"
        aria-modal="true"
        className={styles.dialog}
        onClose={restoreFocus}
        ref={dialogRef}
      >
        {activeProject && (
          <div className={styles.dialogContent}>
            <div className={styles.dialogHeading}>
              <h2 id="project-dialog-title">
                {text.dialog(activeProject.locales[locale].title)}
              </h2>
              <button onClick={() => dialogRef.current?.close()} type="button">
                {text.close}
              </button>
            </div>
            {activeMedia && (
              <figure
                className={`${previewStyles.projectPreview} ${activeProject.slug === 'automatizacion-n8n' ? previewStyles.n8nPreview : ''}`}
              >
                <ProjectPreviewImage asset={activeMedia} locale={locale} />
              </figure>
            )}
            <ProjectFacts project={activeProject} locale={locale} />
            <ProjectLinks project={activeProject} locale={locale} />
          </div>
        )}
      </dialog>
    </section>
  )
}
