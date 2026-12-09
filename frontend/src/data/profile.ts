import type { LocalizedRecord } from '../config/media'

export interface LocalizedProfileContent {
  headline: string
  summary: string
}

export interface LocalizedEducationEntry {
  title: string
  institution: string
  period?: string
  description: string
}

export interface LocalizedExperienceEntry {
  period?: string
  title: string
  organization?: string
  description: string
}

/** Perfil profesional basado en el CV español vigente registrado en D-06. */
export const profile: LocalizedRecord<LocalizedProfileContent> = {
  es: {
    headline: 'Ingeniero de Software Full-Stack',
    summary:
      'Diseño y desarrollo productos full stack con React, Java y Python. Integro APIs, datos e inteligencia artificial para resolver problemas reales.',
  },
  en: {
    headline: 'Full-Stack Software Engineer',
    summary:
      'I design and build full-stack products with React, Java, and Python. I integrate APIs, data, and artificial intelligence to solve real problems.',
  },
}

/** Trayectoria del portfolio, el CV y las confirmaciones del propietario. */
export const experience: LocalizedRecord<LocalizedExperienceEntry[]> = {
  es: [
    {
      title: 'Servicio social',
      organization: 'Agencia Espacial Mexicana (AEM)',
      description: 'Realizo mi servicio social actualmente.',
    },
    {
      title: 'Liderazgo de proyecto en hackatón',
      organization: 'No Country',
      description: 'Lidero un proyecto en un hackatón actualmente en curso.',
    },
    {
      title: 'Liderazgo de MediFlow en hackatón',
      organization: 'Oracle Next Education (ONE)',
      description:
        'Lideré el proyecto colaborativo MediFlow, enfocado en el triaje y la auditoría de documentos clínicos, durante el hackatón final. El proyecto está desplegado en Oracle Cloud Infrastructure (OCI).',
    },
    {
      period: 'T1 2025–presente',
      title: 'Desarrollo de proyectos del portafolio',
      description:
        'Desarrollo proyectos de software publicados, incluido Tzompcomer B2B, con componentes de frontend y backend.',
    },
  ],
  en: [
    {
      title: 'Social service placement',
      organization: 'Mexican Space Agency (AEM)',
      description: 'I am currently completing my social service placement.',
    },
    {
      title: 'Hackathon project leadership',
      organization: 'No Country',
      description: 'I am currently leading a project in an ongoing hackathon.',
    },
    {
      title: 'MediFlow hackathon project lead',
      organization: 'Oracle Next Education (ONE)',
      description:
        'I led MediFlow, a collaborative project focused on clinical document triage and audit, at the program’s final hackathon. The project is deployed on Oracle Cloud Infrastructure (OCI).',
    },
    {
      period: 'Q1 2025–present',
      title: 'Portfolio project development',
      description:
        'I develop published software projects, including Tzompcomer B2B, with frontend and backend components.',
    },
  ],
}

export const education: LocalizedRecord<LocalizedEducationEntry[]> = {
  es: [
    {
      title: 'Licenciatura en Sistemas Computacionales',
      institution:
        'Instituto de Educación a Distancia del Estado de Puebla (IEDEP)',
      period: '2025–presente',
      description: 'Estoy en la etapa final de la licenciatura.',
    },
    {
      title: 'AI for Tech',
      institution: 'Oracle Next Education (ONE) y Alura Latam',
      description:
        'Me formé en IA generativa, sistemas multiagente e infraestructura OCI.',
    },
    {
      title: 'Oracle ONE Next Generation',
      institution: 'Oracle Next Education (ONE)',
      description:
        'Completé el programa, incluidas sus fases y la ruta AI Builder.',
    },
    {
      title: 'ONE Tech AI Builder',
      institution: 'Oracle Next Education (ONE)',
      description: 'Completé la ruta de formación en inteligencia artificial.',
    },
    {
      title: 'OCI Foundations Associate',
      institution: 'Oracle',
      period: '2026',
      description:
        'Obtuve la certificación Oracle Cloud Infrastructure Foundations Associate.',
    },
    {
      title: 'OCI AI Foundations Associate',
      institution: 'Oracle',
      period: '2026',
      description:
        'Obtuve la certificación Oracle Cloud Infrastructure AI Foundations Associate.',
    },
    {
      title: 'Programa Oracle ONE — Back-End Java',
      institution: 'Oracle Next Education (ONE) y Alura Latam',
      period: 'T1 2024–T4 2024',
      description:
        'Participé en un programa de formación en desarrollo backend con Java.',
    },
    {
      title: 'DataCamp Skill Tracks',
      institution: 'DataCamp',
      period: 'T4 2024–T1 2025',
      description:
        'Me formé en AWS Cloud, Git y GitHub, Docker, scripting Bash y visualización de datos.',
    },
  ],
  en: [
    {
      title: 'Bachelor’s program in Computer Systems',
      institution:
        'Instituto de Educación a Distancia del Estado de Puebla (IEDEP)',
      period: '2025–present',
      description: 'I am in the final stage of the degree program.',
    },
    {
      title: 'AI for Tech',
      institution: 'Oracle Next Education (ONE) and Alura Latam',
      description:
        'I trained in generative AI, multi-agent systems, and OCI infrastructure.',
    },
    {
      title: 'Oracle ONE Next Generation',
      institution: 'Oracle Next Education (ONE)',
      description:
        'I completed the program, including its phases and the AI Builder path.',
    },
    {
      title: 'ONE Tech AI Builder',
      institution: 'Oracle Next Education (ONE)',
      description: 'I completed the artificial intelligence learning path.',
    },
    {
      title: 'OCI Foundations Associate',
      institution: 'Oracle',
      period: '2026',
      description:
        'I earned the Oracle Cloud Infrastructure Foundations Associate certification.',
    },
    {
      title: 'OCI AI Foundations Associate',
      institution: 'Oracle',
      period: '2026',
      description:
        'I earned the Oracle Cloud Infrastructure AI Foundations Associate certification.',
    },
    {
      title: 'Oracle ONE Program — Java Backend',
      institution: 'Oracle Next Education (ONE) and Alura Latam',
      period: 'Q1 2024–Q4 2024',
      description:
        'I took part in a backend development program focused on Java.',
    },
    {
      title: 'DataCamp Skill Tracks',
      institution: 'DataCamp',
      period: 'Q4 2024–Q1 2025',
      description:
        'I trained in AWS Cloud, Git and GitHub, Docker, Bash scripting, and data visualization.',
    },
  ],
}
