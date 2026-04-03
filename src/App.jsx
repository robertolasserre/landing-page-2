import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BenefitsSection from './components/BenefitsSection'
import InstallSection from './components/InstallSection'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0F0905] text-white overflow-x-hidden">
      <Navbar />
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Benefícios */}
      <BenefitsSection />
      {/* Section 3 — Instalação */}
      <InstallSection />
      {/* Section 5 — Preço */}
      <Pricing />
      {/* Section 6 — Prova social */}
      <Testimonials />
      {/* Section 7 — FAQ */}
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
