import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const routes = [
  {
    file: 'index.html',
    locale: 'es',
    content: 'Ingeniero de Software Full-Stack',
    canonical: 'https://albertozompantzi-portfolio.pages.dev/',
    cvUrl:
      'https://ik.imagekit.io/seefqe4nn/Portfolio/CV%20Alberto%20Zompantzi%20Full%20Stack.pdf?updatedAt=1795494475254',
  },
  {
    file: 'en/index.html',
    locale: 'en',
    content: 'Full-Stack Software Engineer',
    canonical: 'https://albertozompantzi-portfolio.pages.dev/en/',
    cvUrl: null,
  },
]

const projectSlugs = [
  'mediflow',
  'tzompcomer',
  'divertikids',
  'finshield-ai',
  'automatizacion-n8n',
  'sunnyside-boutique',
  'casa-zompantzi',
]

const allowedProjectLinks = [
  'https://github.com/Alberto-Zompantzi/nexus-ai-agent',
  'https://github.com/Alberto-Zompantzi/Tzompcomer',
  'https://tzompcomer.pages.dev/',
  'https://github.com/Alberto-Zompantzi/divertikids-frontend',
  'https://github.com/Alberto-Zompantzi/Casa--Zompantzi',
  'https://github.com/Alberto-Zompantzi/Sunnyside',
  'https://github.com/Alberto-Zompantzi/MediFlow',
]

const projectImageUrls = [
  'https://ik.imagekit.io/seefqe4nn/Portfolio/finshield',
  'https://ik.imagekit.io/seefqe4nn/Portfolio/tzompcomer',
  'https://ik.imagekit.io/seefqe4nn/Portfolio/divertikids',
  'https://ik.imagekit.io/seefqe4nn/Portfolio/casazompantzi',
  'https://ik.imagekit.io/seefqe4nn/Portfolio/sunnyside',
  'https://ik.imagekit.io/seefqe4nn/Portfolio/Mediflow.png',
  'https://ik.imagekit.io/seefqe4nn/Portfolio/automatizaci%C3%B3n%20presencial%20LinkedIn.jpg',
]

for (const route of routes) {
  const html = await readFile(resolve('out', route.file), 'utf8')

  if (!html.includes(`<html lang="${route.locale}"`)) {
    throw new Error(
      `out/${route.file} is missing its ${route.locale} document language`,
    )
  }

  if (!html.includes(route.content)) {
    throw new Error(
      `out/${route.file} is missing its localized profile content`,
    )
  }

  if (!html.includes(`<link rel="canonical" href="${route.canonical}"`)) {
    throw new Error(`out/${route.file} is missing its canonical URL`)
  }

  for (const [language, url] of [
    ['es', 'https://albertozompantzi-portfolio.pages.dev/'],
    ['en', 'https://albertozompantzi-portfolio.pages.dev/en/'],
    ['x-default', 'https://albertozompantzi-portfolio.pages.dev/'],
  ]) {
    const alternatePattern = new RegExp(
      `<link rel="alternate" hrefLang="${language}" href="${url.replaceAll('/', '\\/')}"`,
      'i',
    )
    if (!alternatePattern.test(html)) {
      throw new Error(
        `out/${route.file} is missing alternate URL ${language}: ${url}`,
      )
    }
  }

  if (!html.includes('og:image') || !html.includes('https://ik.imagekit.io/')) {
    throw new Error(
      `out/${route.file} is missing the verified external share image`,
    )
  }

  if (!html.includes('rel="icon"') || !html.includes('Logo.webp?tr=f-webp')) {
    throw new Error(`out/${route.file} is missing the approved logo favicon`)
  }

  if (!html.includes('fonts.googleapis.com/css2?family=Plus+Jakarta+Sans')) {
    throw new Error(`out/${route.file} is missing the portfolio typeface`)
  }

  const cvLinks = [
    ...html.matchAll(/<a\b[^>]*href="([^"]+\.pdf[^"]*)"[^>]*>/gi),
  ]
  if (route.cvUrl) {
    if (!cvLinks.some(([, href]) => href === route.cvUrl)) {
      throw new Error(
        `out/${route.file} is missing the Spanish CV download link`,
      )
    }
  } else if (cvLinks.length > 0 || /descargar cv|download cv/i.test(html)) {
    throw new Error(`out/${route.file} must not expose a CV download`)
  }

  for (const slug of projectSlugs) {
    if (!html.includes(`id="${slug}"`)) {
      throw new Error(`out/${route.file} is missing project detail #${slug}`)
    }

    if (!html.includes(`href="#${slug}"`)) {
      throw new Error(
        `out/${route.file} is missing the summary link to #${slug}`,
      )
    }

    if (!html.includes(`<dt`)) {
      throw new Error(
        `out/${route.file} is missing visible technical details for #${slug}`,
      )
    }
  }

  const projectPositions = projectSlugs.map((slug) =>
    html.indexOf(`id="${slug}"`),
  )
  if (
    projectPositions.some(
      (position, index) => index > 0 && position < projectPositions[index - 1],
    )
  ) {
    throw new Error(
      `out/${route.file} does not preserve the approved project order`,
    )
  }

  const imageTags = [...html.matchAll(/<img\b[^>]*>/g)].map(([tag]) => tag)
  const projectImageTags = imageTags.filter((tag) =>
    tag.includes('src="https://ik.imagekit.io/seefqe4nn/Portfolio/'),
  )

  if (projectImageTags.length !== projectSlugs.length + 2) {
    throw new Error(
      `out/${route.file} must contain seven project images, the profile portrait, and logo`,
    )
  }

  if (projectImageTags.some((tag) => !/\balt="[^"]*"/.test(tag))) {
    throw new Error(
      `out/${route.file} contains an ImageKit image without alt text`,
    )
  }

  for (const imageUrl of projectImageUrls) {
    if (!projectImageTags.some((tag) => tag.includes(`src="${imageUrl}`))) {
      throw new Error(
        `out/${route.file} is missing a project ImageKit image: ${imageUrl}`,
      )
    }
  }

  for (const link of allowedProjectLinks) {
    if (!html.includes(`href="${link}"`)) {
      throw new Error(
        `out/${route.file} is missing an approved project link: ${link}`,
      )
    }
  }

  if (
    html.includes('140.84.168.9') ||
    /onrender\.com|render\.com/i.test(html)
  ) {
    throw new Error(
      `out/${route.file} exposes an unapproved project service URL`,
    )
  }

  if (html.includes('PENDIENTE')) {
    throw new Error(`out/${route.file} contains PENDIENTE in published HTML`)
  }

  if (html.includes('<select')) {
    throw new Error(
      `out/${route.file} must start without hydrated catalog filters`,
    )
  }
}

const sitemap = await readFile(resolve('out', 'sitemap.xml'), 'utf8')
for (const url of [
  'https://albertozompantzi-portfolio.pages.dev/',
  'https://albertozompantzi-portfolio.pages.dev/en/',
]) {
  if (!sitemap.includes(`<loc>${url}</loc>`)) {
    throw new Error(`out/sitemap.xml is missing ${url}`)
  }
}
for (const language of [
  'hreflang="es"',
  'hreflang="en"',
  'hreflang="x-default"',
]) {
  if (!sitemap.includes(language)) {
    throw new Error(`out/sitemap.xml is missing language alternate ${language}`)
  }
}

for (const filename of [
  'react-original.svg',
  'typescript-original.svg',
  'nextjs-original.svg',
  'java-original.svg',
  'spring-original.svg',
  'postgresql-original.svg',
  'python-original.svg',
  'docker-original.svg',
  'cloudflare-original.svg',
]) {
  const icon = await readFile(
    resolve('public', 'icons', 'devicon-v2.16.0', filename),
  )
  if (icon.byteLength > 15 * 1024) {
    throw new Error(`public/icons/devicon-v2.16.0/${filename} exceeds 15 KB`)
  }
}

console.log(
  'Static export verified: localized profile, CV policy, SEO, sitemap, seven project details, approved links, and icon weight.',
)
