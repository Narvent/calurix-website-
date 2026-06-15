import Nav from './sections/Nav.jsx'
import Hero from './sections/Hero.jsx'
import Pain from './sections/Pain.jsx'
import HowItWorks from './sections/HowItWorks.jsx'
import KenyanFoods from './sections/KenyanFoods.jsx'
import Features from './sections/Features.jsx'
import Founder from './sections/Founder.jsx'
import Testimonials from './sections/Testimonials.jsx'
import Pricing from './sections/Pricing.jsx'
import Faq from './sections/Faq.jsx'
import FinalCta from './sections/FinalCta.jsx'
import Footer from './sections/Footer.jsx'
import StickyDownloadBar from './components/StickyDownloadBar.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Pain />
        <HowItWorks />
        <KenyanFoods />
        <Features />
        <Founder />
        <Testimonials />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyDownloadBar />
    </>
  )
}
