import type { Metadata } from 'next'
import { partage } from '@/lib/seo'
import { BASE_URL } from '@/lib/schema'
import { CTA } from '@/components/sections/CTA'
import { languesPour } from '@/data/hreflang'
import { PageHeroEn } from '@/components/sections/PageHeroEn'

const TITLE = 'Free Digital Audit · 123 Digital Lyon'
const DESCRIPTION = 'Request your free 30-minute digital audit with Maurice Timsit. No commitment, just a concrete action plan.'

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
        kicker='Free audit'
        title='A free 30-minute audit of your digital presence'
        intro='A structured look at where your business stands online: what people search for, what your site answers today, and where the gap between the two is costing you customers. You leave with the three changes worth making first, in writing, whether or not you work with me afterwards.'
        points={[
          'Leave your details in the form: I call you back within 24 hours and we set a time for the 30 minutes.',
          'No commitment and no sales script.',
          'A written summary you can hand to anyone, including another agency.',
        ]}
      />
      <CTA lang="en" />
    </>
  )
}
