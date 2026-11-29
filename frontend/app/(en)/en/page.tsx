import type { Metadata } from 'next'
import { ProfilePage } from '../../../src/components/profile-page'
import { getPageMetadata } from '../../../src/config/site'
import { education, experience, profile } from '../../../src/data/profile'

export const metadata: Metadata = getPageMetadata('en')

export default function EnglishHomePage() {
  return (
    <ProfilePage
      locale="en"
      profile={profile.en}
      experience={experience.en}
      education={education.en}
    />
  )
}
