import { SectionHeading } from './section-heading'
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
  es: { label: 'Stack principal', title: 'Tecnologías que uso' },
  en: { label: 'Core stack', title: 'Technologies I use' },
} as const

export function TechMarquee({ locale }: { locale: 'es' | 'en' }) {
  const text = copy[locale]

  return (
    <section
      className={styles.section}
      id="stack"
      aria-labelledby="stack-title"
    >
      <SectionHeading id="stack-title" label={text.label} title={text.title} />
      <ul className={styles.list} aria-label={text.title}>
        {technologies.map((technology) => (
          <li className={styles.tag} key={technology.name}>
            {/* biome-ignore lint/performance/noImgElement: local SVG marks are decorative beside their searchable text names. */}
            <img
              alt=""
              height="24"
              loading="lazy"
              src={`/icons/devicon-v2.16.0/${technology.icon}`}
              width="24"
            />
            <span>{technology.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
