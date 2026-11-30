import type { Metadata } from 'next'
import { ProfilePage } from '../../src/components/profile-page'
import { getPageMetadata } from '../../src/config/site'
import { education, experience, profile } from '../../src/data/profile'

export const metadata: Metadata = getPageMetadata('es')

export default function SpanishHomePage() {
  return (
    <ProfilePage
      locale="es"
      profile={profile.es}
      experience={experience.es}
      education={education.es}
    />
  )
}
