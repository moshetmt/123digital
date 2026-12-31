import type { Metadata } from 'next'
import { partage } from '@/lib/seo'
import { BASE_URL } from '@/lib/schema'
import { CTA } from '@/components/sections/CTA'
import { languesPour } from '@/data/hreflang'
import { PageHeroEn } from '@/components/sections/PageHeroEn'

const TITLE = 'Free 15-Minute Call · 123 Digital Lyon'
const DESCRIPTION = 'Book a free 15-minute call with Maurice Timsit, digital consultant in Lyon. No commitment.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...partage({ title: TITLE, description: DESCRIPTION, path: '/en/audit' }),
  alternates: {
    canonical: `${BASE_URL}/en/audit`,
    ...languesPour('/en/audit'),
  },
}

export default function AuditPageEN() {
  return (
    <>
      <PageHeroEn
        kicker='Free call'
        title='A free 15-minute call about your digital presence'
        intro='Tell me where your business stands online and where you are stuck. In 15 minutes I tell you which next step makes sense, including none at all.'
        points={[
          'Leave your details in the form: I call you back within 24 hours and we set a time for the 15 minutes.',
          'No commitment and no sales script.',
          'You leave knowing which next step fits your case.',
        ]}
      />
      <CTA lang="en" />
    </>
  )
}
