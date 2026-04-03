import DynamicBackground from './components/DynamicBackground'
import Navbar from './components/Navbar'
import BenefitsSection from './components/BenefitsSection'
import Hero from './components/Hero'
import InstallSection from './components/InstallSection'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      <DynamicBackground />
      <div className="relative z-10">
        <Navbar />
        {/* Section 1 — Benefícios (estagiário → perguntas) */}
        <BenefitsSection />
        {/* Section 2 — Hero (vídeo demonstrativo) */}
        <Hero />
        {/* Section 3 — Instalação */}
        <InstallSection />
        {/* Section 4 — Preço */}
        <Pricing />
        {/* Section 5 — Prova social */}
        <Testimonials />
        {/* Section 6 — FAQ */}
        <FAQ />
        <Footer />
        <WhatsAppButton />
      </div>
    </div>
  )
}
