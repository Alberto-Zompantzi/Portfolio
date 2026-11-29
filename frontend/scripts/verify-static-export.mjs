import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const routes = [
  {
    file: 'index.html',
    locale: 'es',
    content: 'Ingeniero de Software Full-Stack',
  },
  {
    file: 'en/index.html',
    locale: 'en',
    content: 'Full-Stack Software Engineer',
  },
]

const projectSlugs = [
  'finshield-ai',
  'tzompcomer',
  'divertikids',
  'casa-zompantzi',
  'sunnyside-boutique',
  'mediflow',
  'automatizacion-n8n',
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

  for (const slug of projectSlugs) {
    if (!html.includes(`id="${slug}"`)) {
      throw new Error(`out/${route.file} is missing project detail #${slug}`)
    }

    if (!html.includes(`href="#${slug}"`)) {
      throw new Error(
        `out/${route.file} is missing the summary link to #${slug}`,
      )
    }
  }

  const imageTags = [...html.matchAll(/<img\b[^>]*>/g)].map(([tag]) => tag)
  const projectImageTags = imageTags.filter((tag) =>
    tag.includes('src="https://ik.imagekit.io/seefqe4nn/Portfolio/'),
  )

  if (projectImageTags.length !== projectSlugs.length + 1) {
    throw new Error(
      `out/${route.file} must contain seven ImageKit project images and the ImageKit profile image`,
    )
  }

  if (projectImageTags.some((tag) => !/\balt="[^"]+"/.test(tag))) {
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
}

console.log(
  'Static export verified: / and /en contain localized profile and seven project details with ImageKit imagery and approved links.',
)
