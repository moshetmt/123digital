import type { Metadata } from 'next'
import { partage } from '@/lib/seo'
import { Hero }      from '@/components/sections/Hero'
import { Services }  from '@/components/sections/Services'
import { About }     from '@/components/sections/About'
import { Portfolio } from '@/components/sections/Portfolio'
import { Process }   from '@/components/sections/Process'
import { FAQ }       from '@/components/sections/FAQ'
import { CTA }       from '@/components/sections/CTA'
import { Zones }     from '@/components/sections/Zones'
import { JsonLd }    from '@/components/seo/JsonLd'
import { faqPageSchema } from '@/lib/schema'
import { getHomeFaqs } from '@/data/faq'
import { BASE_URL as BU } from '@/lib/schema'
import { languesPour } from '@/data/hreflang'

const TITLE = '123 Digital Lyon · Digital Growth Expert for SMEs'
const DESCRIPTION = 'Maurice Timsit, digital consultant in Lyon: SEO, web design, online advertising and automation for SMEs. Free 15-minute call.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...partage({ title: TITLE, description: DESCRIPTION, path: '/en' }),
  alternates: {
    canonical: `${BU}/en`,
    ...languesPour('/en'),
  },
}

export default function HomePageEN() {
  return (
    <>
      <JsonLd schema={faqPageSchema(getHomeFaqs('en'))} />
      <Hero lang="en" />
      <Services lang="en" />
      <Portfolio lang="en" />
      <Process lang="en" />
      <About lang="en" />
      <FAQ lang="en" />
      <CTA lang="en" />
      <Zones lang="en" />
    </>
  )
}
