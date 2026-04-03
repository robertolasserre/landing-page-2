import { Quote, Star } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import SectionArrow from './SectionArrow'

const TESTIMONIALS = [
  {
    name: 'Dr. Marcos Silva',
    area: 'Direito Civil e Trabalhista',
    initials: 'MS',
    stars: 5,
    old_tool: 'ChatGPT',
    quote: 'Abandonei o ChatGPT depois de conhecer a Skill. Não volto mais. A diferença é absurda — antes eu passava 2 horas revisando o que a IA gerava. Agora a petição já sai estruturada, fundamentada e no padrão do tribunal.',
  },
  {
    name: 'Dra. Ana Costa',
    area: 'Direito do Consumidor',
    initials: 'AC',
    stars: 5,
    old_tool: 'Gemini',
    quote: 'Testei todas as IAs do mercado: ChatGPT, Gemini, Copilot. Hoje só uso Claude com essa Skill. A diferença é que ela conversa, entende o contexto e entrega algo que eu realmente assino sem vergonha.',
  },
  {
    name: 'Dr. Roberto Farias',
    area: 'Direito Previdenciário',
    initials: 'RF',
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
        <span
          className="absolute font-headline text-3xl font-bold text-gradient-orange transition-all duration-250 ease-in"
          style={{ transform: flip ? 'translateY(-120%) scale(0.8)' : 'translateY(0) scale(1)', opacity: flip ? 0 : 1 }}
        >
          {count.toLocaleString('pt-BR')}+
        </span>
        <span
          className="absolute font-headline text-3xl font-bold text-gradient-orange transition-all duration-250 ease-out"
          style={{ transform: flip ? 'translateY(0) scale(1)' : 'translateY(120%) scale(0.8)', opacity: flip ? 1 : 0 }}
        >
          {(count + 1).toLocaleString('pt-BR')}+
        </span>
      </div>
      <p className="text-white/30 text-xs mt-1">Advogados usando</p>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="prova-social" className="relative py-28 overflow-x-hidden">

      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/8">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/35">Prova social</span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-[-0.035em] text-white">
            O que dizem os advogados que{' '}
            <br className="hidden sm:block" />
            <span className="text-gradient-orange">compraram a Skill</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="glass rounded-2xl p-6 flex flex-col gap-5 hover:bg-white/[0.05] transition-all duration-300 group"
            >
              {/* Stars + badge */}
              <div className="flex items-center gap-1">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} size={13} className="text-[#E8682A] fill-[#E8682A]" />
                ))}
                <span className="ml-auto text-[10px] text-white/25 px-2 py-0.5 rounded-full border border-white/8">
                  Migrou do {t.old_tool}
                </span>
              </div>

              {/* Quote */}
              <div className="relative flex-1">
                <Quote size={16} className="text-[#E8682A]/20 absolute -top-1 -left-1" />
                <p className="text-white/45 text-sm leading-relaxed pl-4 italic">"{t.quote}"</p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-9 h-9 rounded-full bg-[#E8682A]/20 border border-[#E8682A]/30 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-white/25 text-xs">{t.area}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="glass rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-center justify-center gap-8">
          <AnimatedCounter />
          <div className="w-px h-10 bg-white/8 hidden sm:block" />
          <div className="text-center">
            <p className="font-headline text-3xl font-bold text-gradient-orange">4.9/5</p>
            <p className="text-white/30 text-xs mt-1">Avaliação média</p>
          </div>
          <div className="w-px h-10 bg-white/8 hidden sm:block" />
          <div className="text-center">
            <p className="font-headline text-3xl font-bold text-gradient-orange">98%</p>
            <p className="text-white/30 text-xs mt-1">Recomendariam</p>
          </div>
        </div>

      </div>

      <SectionArrow targetId="faq" />
    </section>
  )
}
