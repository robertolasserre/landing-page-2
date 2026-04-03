import { useState, useEffect } from 'react'
import SectionArrow from './SectionArrow'

const PHRASES = [
  'Você deseja pedir lucros cessantes?',
  'Há quanto tempo isso ocorreu?',
  'Qual a placa do veículo da parte ré?',
  'Deseja pedir o cumprimento forçado da oferta, Art. 35, CDC?',
]

function Typewriter({ words, speed = 60, delayBetweenWords = 2200 }) {
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)

  const currentWord = words[wordIndex]

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentWord.length) {
          setDisplayText(currentWord.substring(0, charIndex + 1))
          setCharIndex(charIndex + 1)
        } else {
          setTimeout(() => setIsDeleting(true), delayBetweenWords)
        }
      } else {
        if (charIndex > 0) {
          setDisplayText(currentWord.substring(0, charIndex - 1))
          setCharIndex(charIndex - 1)
        } else {
          setIsDeleting(false)
          setWordIndex(prev => (prev + 1) % words.length)
        }
      }
    }, isDeleting ? speed / 2 : speed)
    return () => clearTimeout(timeout)
  }, [charIndex, currentWord, isDeleting, speed, delayBetweenWords, wordIndex, words])

  useEffect(() => {
    const interval = setInterval(() => setShowCursor(p => !p), 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <span>
      {displayText}
      <span className="ml-0.5 transition-opacity duration-75 text-orange-400" style={{ opacity: showCursor ? 1 : 0 }}>|</span>
    </span>
  )
}

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="relative min-h-screen flex flex-col items-center justify-center py-20 overflow-x-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0905] via-[#1A0F0A]/60 to-[#0F0905]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/4 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 w-full flex flex-col items-center gap-14">

        {/* Headline */}
        <h2 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.45] tracking-[-0.035em] text-white text-center max-w-3xl">
          Não tem porquê gastar com estagiário se{' '}
          <span
            className="text-white"
            style={{
              background: 'linear-gradient(to bottom, transparent 55%, rgba(222,115,76,0.55) 55%)',
              paddingLeft: '3px',
              paddingRight: '3px',
            }}
          >
            uma habilidade do Claude
          </span>{' '}
          faz o trabalho por você.
        </h2>

        {/* Typewriter block */}
        <div className="w-full flex flex-col gap-5">
          <p className="text-white/25 text-xs font-semibold tracking-widest uppercase text-center">
            Perguntas que o Claude faz enquanto monta sua petição
          </p>
          <div
            className="min-h-[120px] flex items-center justify-center text-center px-4"
          >
            <p className="font-headline text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-snug">
              <Typewriter words={PHRASES} speed={55} delayBetweenWords={2400} />
            </p>
          </div>
        </div>

        {/* Sub-label */}
        <p className="font-headline text-xl md:text-2xl font-black text-white tracking-widest uppercase text-center">
          Habilidade de Petição Inicial Automática
        </p>

        {/* CTA */}
        <a
          href="#precos"
          className="inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-orange-500 hover:bg-orange-400 text-white font-headline font-bold text-base uppercase tracking-wide transition-all duration-200 glow-orange hover:scale-[1.02] active:scale-[0.98]"
        >
          Quero comprar a habilidade e aprender a instalar no meu Claude
        </a>

        {/* Stat */}
        <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-6 py-4 rounded-2xl border border-orange-500/20 bg-orange-500/5">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-headline font-bold text-gradient-orange">+750</span>
            <div className="text-left">
              <p className="text-white font-semibold text-sm leading-tight">petições geradas</p>
              <p className="text-white/40 text-xs">em apenas 1 semana</p>
            </div>
          </div>
          <div className="hidden sm:block w-px h-8 bg-[#3D2218]" />
          <p className="text-white/40 text-xs max-w-[220px] text-center sm:text-left">
            Advogados em todo o Brasil já estão usando a Skill para produzir mais rápido.
          </p>
        </div>

      </div>

      <SectionArrow targetId="instalacao" />
    </section>
  )
}
