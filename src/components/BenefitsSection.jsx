import { useState, useEffect } from 'react'
import SectionArrow from './SectionArrow'

const PHRASES = [
  'Você deseja pedir lucros cessantes?',
  'Há quanto tempo isso ocorreu?',
  'Qual a placa do veículo da parte ré?',
  'Deseja pedir o cumprimento forçado da oferta, Art. 35, CDC?',
]

function Typewriter({ words, speed = 55, delayBetweenWords = 2400 }) {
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
    const interval = setInterval(() => setShowCursor(p => !p), 530)
    return () => clearInterval(interval)
  }, [])

  return (
    <span>
      {displayText}
      <span
        className="ml-0.5 text-[#E8682A]"
        style={{ opacity: showCursor ? 1 : 0, transition: 'opacity 0.1s' }}
      >|</span>
    </span>
  )
}

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="relative min-h-screen flex flex-col items-center justify-center py-24 pt-36 overflow-x-hidden">

      <div className="max-w-5xl mx-auto px-6 w-full flex flex-col items-center gap-16">

        {/* Badge */}
        <div
          className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10"
          style={{ opacity: 0 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#E8682A] shadow-[0_0_6px_rgba(232,104,42,0.8)]" />
          <span className="text-xs text-white/50 font-medium tracking-widest uppercase">
            IA Jurídica para Advogados
          </span>
        </div>

        {/* Headline */}
        <div
          className="animate-fade-up text-center flex flex-col gap-4"
          style={{ animationDelay: '0.08s', opacity: 0 }}
        >
          <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[1.05] text-white">
            O Claude é a nova IA{' '}
            <br className="hidden sm:block" />
            <span className="text-gradient-orange">mais potente do mercado.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/40 font-medium tracking-tight max-w-2xl mx-auto leading-snug">
            E essa habilidade deixa ela muito melhor.
          </p>
        </div>

        {/* Typewriter glass card */}
        <div
          className="animate-fade-up w-full max-w-3xl"
          style={{ animationDelay: '0.16s', opacity: 0 }}
        >
          <div className="glass-orange rounded-3xl p-8 md:p-10 flex flex-col gap-6">
            <p className="text-white/30 text-xs font-semibold tracking-[0.2em] uppercase text-center">
              Perguntas que o Claude faz enquanto monta sua petição
            </p>
            <div className="min-h-[80px] md:min-h-[60px] flex items-center justify-center text-center">
              <p className="font-headline text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-snug">
                <Typewriter words={PHRASES} speed={55} delayBetweenWords={2400} />
              </p>
            </div>
            {/* Divider line */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#E8682A]/20 to-transparent" />
            <p className="font-headline text-xs font-black text-white/20 tracking-[0.25em] uppercase text-center">
              Habilidade de Petição Inicial Automática
            </p>
          </div>
        </div>

        {/* CTA + stat */}
        <div
          className="animate-fade-up flex flex-col items-center gap-6"
          style={{ animationDelay: '0.24s', opacity: 0 }}
        >
          <a
            href="#precos"
            className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-[#E8682A] hover:bg-[#F07840] text-white font-headline font-bold text-sm uppercase tracking-widest transition-all duration-300 shadow-[0_0_40px_rgba(232,104,42,0.35),inset_0_1px_0_rgba(255,255,255,0.15)] hover:shadow-[0_0_60px_rgba(232,104,42,0.5)] hover:scale-[1.03] active:scale-[0.98]"
          >
            Quero comprar a habilidade
          </a>

          <div className="flex items-center gap-3 text-white/25 text-sm">
            <span>Pagamento único</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>Acesso imediato</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>7 dias de garantia</span>
          </div>
        </div>

        {/* Stats row */}
        <div
          className="animate-fade-up w-full max-w-2xl"
          style={{ animationDelay: '0.32s', opacity: 0 }}
        >
          <div className="glass rounded-2xl px-8 py-5 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            <div className="text-center">
              <p className="font-headline text-3xl font-bold text-gradient-orange">+2.347</p>
              <p className="text-white/30 text-xs mt-1">Advogados usando</p>
            </div>
            <div className="hidden sm:block w-px h-8 bg-white/8" />
            <div className="text-center">
              <p className="font-headline text-3xl font-bold text-gradient-orange">+750</p>
              <p className="text-white/30 text-xs mt-1">Petições por semana</p>
            </div>
            <div className="hidden sm:block w-px h-8 bg-white/8" />
            <div className="text-center">
              <p className="font-headline text-3xl font-bold text-gradient-orange">4.9/5</p>
              <p className="text-white/30 text-xs mt-1">Avaliação média</p>
            </div>
          </div>
        </div>

      </div>

      <SectionArrow targetId="demo" />
    </section>
  )
}
