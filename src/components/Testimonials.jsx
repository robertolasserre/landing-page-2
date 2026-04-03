import { Quote, Star } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import SectionArrow from './SectionArrow'

const TESTIMONIALS = [
  {
    name: 'Dr. Marcos Silva',
    area: 'Direito Civil e Trabalhista',
    initials: 'MS',
    color: 'from-[#5C3525] to-[#3D1E10]',
    stars: 5,
    old_tool: 'ChatGPT',
    quote: 'Abandonei o ChatGPT depois de conhecer a Skill. Não volto mais. A diferença é absurda antes eu passava 2 horas revisando o que a IA gerava. Agora a petição já sai estruturada, fundamentada e no padrão do tribunal.',
  },
  {
    name: 'Dra. Ana Costa',
    area: 'Direito do Consumidor',
    initials: 'AC',
    color: 'from-purple-700 to-purple-900',
    stars: 5,
    old_tool: 'Gemini',
    quote: 'Testei todas as IAs do mercado: ChatGPT, Gemini, Copilot. Hoje só uso Claude com essa Skill. A diferença é que ela conversa, entende o contexto e entrega algo que eu realmente assino sem vergonha.',
  },
  {
    name: 'Dr. Roberto Farias',
    area: 'Direito Previdenciário',
    initials: 'RF',
    color: 'from-orange-700 to-orange-900',
    stars: 5,
    old_tool: 'ChatGPT',
    quote: 'Parei de brigar com prompts. A Skill conversa comigo e entende exatamente o que preciso. Produzo com muito mais confiança e em menos tempo.',
  },
]

function AnimatedCounter() {
  const [count, setCount] = useState(2347)
  const [flip, setFlip] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setFlip(true)
      setTimeout(() => {
        setCount(c => c + 1)
        setFlip(false)
      }, 250)
    }, 25000)
    return () => clearInterval(intervalRef.current)
  }, [])

  return (
    <div className="text-center">
      <div className="relative h-12 flex items-center justify-center overflow-hidden">
        {/* outgoing number */}
        <span
          className="absolute font-headline text-3xl font-bold text-gradient-orange transition-all duration-250 ease-in"
          style={{ transform: flip ? 'translateY(-120%) scale(0.8)' : 'translateY(0) scale(1)', opacity: flip ? 0 : 1 }}
        >
          {count.toLocaleString('pt-BR')}+
        </span>
        {/* incoming number */}
        <span
          className="absolute font-headline text-3xl font-bold text-gradient-orange transition-all duration-250 ease-out"
          style={{ transform: flip ? 'translateY(0) scale(1)' : 'translateY(120%) scale(0.8)', opacity: flip ? 1 : 0 }}
        >
          {(count + 1).toLocaleString('pt-BR')}+
        </span>
      </div>
      <p className="text-white/40 text-sm mt-1">Advogados usando</p>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="prova-social" className="relative py-28 overflow-x-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0905] via-[#1A0F0A]/30 to-[#0F0905]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-[#1A0F0A]/50 mb-4">
            <span className="text-[10px] font-semibold tracking-widest uppercase text-white/40">O que acham do produto</span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-semibold text-white tracking-[-0.03em]">
            O que acham os advogados que<br />
            <span className="text-gradient-orange">compraram a skill de petição inicial</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card-warm rounded-2xl p-6 flex flex-col gap-4 hover:border-orange-500/20 transition-all duration-300">
              <div className="flex items-center gap-1">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} size={14} className="text-orange-400 fill-orange-400" />
                ))}
                <span className="ml-auto text-[10px] text-white/30 px-2 py-0.5 rounded-full border border-[#3D2218]">
                  Migrou do {t.old_tool}
                </span>
              </div>

              <div className="relative">
                <Quote size={18} className="text-orange-500/20 absolute -top-1 -left-1" />
                <p className="text-white/50 text-sm leading-relaxed pl-4 italic">"{t.quote}"</p>
              </div>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[#3D2218]/50">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-white/30 text-xs">{t.area}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Animated stats */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 p-6 rounded-2xl border border-[#3D2218]/50 bg-[#1A0F0A]/30">
          <AnimatedCounter />
          <div className="w-px h-10 bg-[#3D2218] hidden sm:block" />
          <div className="text-center">
            <p className="font-headline text-3xl font-bold text-gradient-orange">4.9/5</p>
            <p className="text-white/40 text-sm mt-1">Avaliação média</p>
          </div>
          <div className="w-px h-10 bg-[#3D2218] hidden sm:block" />
          <div className="text-center">
            <p className="font-headline text-3xl font-bold text-gradient-orange">98%</p>
            <p className="text-white/40 text-sm mt-1">Recomendariam</p>
          </div>
        </div>
      </div>
      <SectionArrow targetId="faq" />
    </section>
  )
}
