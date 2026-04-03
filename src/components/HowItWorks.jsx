import { useState, useEffect, useRef } from 'react'
import { MessageSquare, Download } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    title: 'Diga que quer uma inicial',
    text: 'O Claude irá ativar a Skill de Petição Inicial e conversar com você enquanto constrói a peça.',
    img: '/assets/carousel/step-1.jpg',
  },
  {
    number: '02',
    title: 'Responda as Perguntas',
    text: 'Responda as perguntas da Skill de Petição Inicial e veja a peça sendo construída em tempo real, pergunta por pergunta.',
    img: '/assets/carousel/step-2.png',
  },
  {
    number: '03',
    title: 'Julgados Verificáveis',
    text: 'A Skill irá cuidar do embasamento jurisprudencial e argumentativo — você só resume os fatos. O Claude pesquisa e fundamenta.',
    img: '/assets/carousel/step-3.png',
  },
  {
    number: '04',
    title: 'Pedidos ao Juiz Sugeridos',
    text: 'Os pedidos ao juiz também serão sugeridos pela Skill — você define o que entra e o que sai.',
    img: '/assets/carousel/step-4.png',
  },
  {
    number: '05',
    title: 'Petição Pronta',
    text: 'Após revisar, solicite o arquivo .docx e está pronto! Você economizou horas de trabalho e tem uma petição confiável e formatada em padrão ABNT.',
    img: '/assets/carousel/step-5.png',
  },
]

export default function HowItWorks() {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const intervalRef = useRef(null)

  const goTo = (index) => {
    if (isAnimating || index === current) return
    setIsAnimating(true)
    setCurrent(index)
    setTimeout(() => setIsAnimating(false), 400)
  }

  const next = () => goTo((current + 1) % STEPS.length)

  useEffect(() => {
    intervalRef.current = setInterval(next, 5000)
    return () => clearInterval(intervalRef.current)
  }, [current])

  const resetAutoplay = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(next, 5000)
  }

  // install video ratio: 1920x946 → 49.27%
  const videoRatio = (946 / 1920) * 100

  return (
    <section id="como-funciona" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0905] via-[#1A0F0A]/40 to-[#0F0905]" />

      <div className="relative max-w-5xl mx-auto px-6 flex flex-col gap-20">

        {/* ── CAROUSEL BLOCK ── */}
        <div className="flex flex-col gap-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-[#1A0F0A]/50 mb-4">
              <span className="text-[10px] font-semibold tracking-widest uppercase text-white/40">Demonstração passo a passo</span>
            </div>
            <h2 className="font-headline text-4xl md:text-5xl font-semibold text-white tracking-[-0.03em]">
              Veja Como Funciona
            </h2>
          </div>

          {/* Step layout: numbers left | image + text right */}
          <div className="flex gap-8 items-start">

            {/* Numbers sidebar */}
            <div className="flex flex-col gap-3 pt-2 flex-shrink-0">
              {STEPS.map((step, i) => (
                <button
                  key={i}
                  onClick={() => { goTo(i); resetAutoplay() }}
                  className="flex items-center gap-2 group text-left"
                >
                  <span className={`font-headline font-bold tabular-nums transition-all duration-300 leading-none ${
                    i === current
                      ? 'text-orange-400 text-4xl'
                      : 'text-white/20 text-xl hover:text-white/40'
                  }`}>
                    {step.number}
                  </span>
                  {i === current && (
                    <div className="w-1 h-6 rounded-full bg-orange-500 flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>

            {/* Image + text */}
            <div className="flex-1 flex flex-col gap-6 min-w-0">
              {/* Image */}
              <div
                className={`card-warm rounded-2xl overflow-hidden transition-all duration-400 ${isAnimating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
              >
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <img
                    src={STEPS[current].img}
                    alt={`Passo ${STEPS[current].number}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                </div>
              </div>

              {/* Text */}
              <div className={`flex flex-col gap-3 transition-all duration-400 ${isAnimating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
                <h3 className="font-headline text-2xl md:text-3xl font-bold text-white leading-tight">
                  {STEPS[current].title}
                </h3>
                <p className="text-white/60 text-base md:text-lg leading-relaxed">
                  {STEPS[current].text}
                </p>
              </div>

              {/* Dot navigation */}
              <div className="flex items-center gap-2">
                {STEPS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { goTo(i); resetAutoplay() }}
                    className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-orange-500' : 'w-2 h-2 bg-[#3D2218] hover:bg-[#5C3525]'}`}
                  />
                ))}
                <span className="ml-auto text-xs text-white/30">{current + 1}/{STEPS.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── DIVIDER ── */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#3D2218]/60 to-transparent" />
          <span className="text-[10px] font-semibold tracking-widest uppercase text-white/20">Instalação</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#3D2218]/60 to-transparent" />
        </div>

        {/* ── INSTALL VIDEO BLOCK ── */}
        <div className="flex flex-col gap-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-orange-500/20 bg-orange-500/5 mb-4">
              <Download size={11} className="text-orange-400" />
              <span className="text-[10px] font-semibold tracking-widest uppercase text-orange-400">Como instalar</span>
            </div>
            <h2 className="font-headline text-3xl md:text-4xl font-semibold text-white tracking-[-0.03em]">
              Como instalar a Skill no Claude?
            </h2>
            <p className="text-white/40 text-sm mt-2">Processo simples, feito em menos de 2 minutos.</p>
          </div>

          {/* Video — native 1920×946 ratio */}
          <div className="rounded-2xl overflow-hidden border border-[#3D2218]/60 shadow-[0_20px_60px_rgba(0,0,0,0.5)] bg-[#1A0F0A]">
            <div className="relative w-full" style={{ paddingBottom: `${videoRatio}%` }}>
              <video
                id="install-video"
                className="absolute inset-0 w-full h-full object-contain bg-[#1A0F0A]"
                controls
                playsInline
                preload="metadata"
              >
                <source src="/assets/videos/install.mp4" type="video/mp4" />
                <source src="/assets/videos/install.webm" type="video/webm" />
              </video>
            </div>
          </div>

          {/* Support */}
          <div className="card-warm rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">E se eu não conseguir instalar?</p>
              <p className="text-white/40 text-xs leading-relaxed mt-1">
                Temos suporte via Chat Ao-Vivo e Whatsapp prontos para te ajudar.
              </p>
            </div>
            <a
              href="https://api.whatsapp.com/message/R4XF62VEANBLH1?autoload=1&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-semibold text-sm transition-all duration-200 glow-orange flex-shrink-0"
            >
              <MessageSquare size={15} />
              Falar com Suporte
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
