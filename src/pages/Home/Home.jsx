import Comparison from '../../components/Comparison/Comparison.jsx'
import Faq from '../../components/Faq/Faq.jsx'
import FeaturesStrip from '../../components/FeaturesStrip/FeaturesStrip.jsx'
import FinalCta from '../../components/FinalCta/FinalCta.jsx'
import Hero from '../../components/Hero/Hero.jsx'
import HowItWorks from '../../components/HowItWorks/HowItWorks.jsx'
import Pricing from '../../components/Pricing/Pricing.jsx'
import PlanSection from '../../components/PlanSection/PlanSection.jsx'
import Scholarships from '../../components/Scholarships/Scholarships.jsx'
import SocialCauses from '../../components/SocialCauses/SocialCauses.jsx'
import Teachers from '../../components/Teachers/Teachers.jsx'
import Testimonials from '../../components/Testimonials/Testimonials.jsx'
import { useSeo } from '../../utils/useSeo.js'

export default function Home() {
  useSeo({
    title: 'English Coach Idiomas — Inglês online com aula particular',
    description:
      'Inglês online com aula particular para adolescentes a partir de 13 anos e adultos. Agende sua aula experimental grátis.',
    path: '/',
  })

  return (
    <>
      <Hero />
      <FeaturesStrip />
      <HowItWorks />
      <PlanSection />
      <Comparison />
      <Pricing />
      <Scholarships />
      <Teachers />
      <Testimonials />
      <SocialCauses />
      <Faq />
      <FinalCta />
    </>
  )
}
