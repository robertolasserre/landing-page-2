import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SectionArrow from './SectionArrow'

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
    title: 'Sugestão de Pedidos',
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

function MotionCarousel() {
  const [current, setCurrent] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState(0)
  const [offset, setOffset] = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const intervalRef = useRef(null)
  const trackRef = useRef(null)

  const goTo = (index) => {
    if (transitioning) return
    setTransitioning(true)
    setCurrent(index)
    setTimeout(() => setTransitioning(false), 450)
  }

  const next = () => goTo((current + 1) % STEPS.length)
  const prev = () => goTo((current - 1 + STEPS.length) % STEPS.length)

  const resetAutoplay = () => {
    clearInterval(intervalRef.current)
    intervalRef.current = setInterval(next, 4000)
  }

  useEffect(() => {
    intervalRef.current = setInterval(next, 4000)
    return () => clearInterval(intervalRef.current)
  }, [current])

  const onPointerDown = (e) => {
    setIsDragging(true)
    setDragStart(e.clientX)
    setOffset(0)
    clearInterval(intervalRef.current)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    if (!isDragging) return
    setOffset(e.clientX - dragStart)
  }

  const onPointerUp = () => {
    if (!isDragging) return
    setIsDragging(false)
    if (offset < -60) { next(); resetAutoplay() }
    else if (offset > 60) { prev(); resetAutoplay() }
    else { resetAutoplay() }
    setOffset(0)
  }

  const translateX = -current * 100 + (isDragging ? (offset / (trackRef.current?.offsetWidth || 800)) * 100 : 0)

  return (
    <div className="flex flex-col gap-5">
      {/* Track */}
      <div className="relative overflow-hidden rounded-2xl cursor-grab active:cursor-grabbing select-none">
        <div
          ref={trackRef}
          className="flex"
          style={{
            transform: `translateX(${translateX}%)`,
            transition: isDragging ? 'none' : 'transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        >
          {STEPS.map((step, i) => (
            <div key={i} className="w-full min-w-full">
              {/* Card: image fills full card, text overlaid on vignette */}
              <div className="relative w-full overflow-hidden rounded-2xl bg-[#1A0F0A]" style={{ paddingBottom: '62%' }}>
                {/* Image */}
                <img
                  src={step.img}
                  alt={step.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  draggable={false}
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />

                {/* Step number badge — top left */}
                <div className="absolute top-5 left-5 z-10">
                  <div className="flex items-center gap-2 bg-[#0F0905]/85 backdrop-blur-sm border border-orange-500/40 rounded-full px-3 py-1.5">
                    <span className="text-white/50 text-[10px] font-bold tracking-widest uppercase">Passo</span>
                    <span className="font-headline text-lg font-black text-white leading-none">{step.number}</span>
                  </div>
                </div>

                {/* Bottom vignette */}
                <div className="absolute bottom-0 left-0 right-0 z-10"
                  style={{ background: 'linear-gradient(to top, rgba(15,9,5,0.95) 0%, rgba(15,9,5,0.7) 40%, transparent 100%)', paddingTop: '80px' }}>
                  <div className="px-6 pb-7 flex flex-col gap-2">
                    <h3 className="font-headline text-2xl md:text-3xl font-bold text-white leading-tight drop-shadow-lg">
                      {step.title}
                    </h3>
                    <p className="text-white/65 text-sm md:text-base leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => { prev(); resetAutoplay() }}
          className="w-10 h-10 rounded-xl border border-[#3D2218] hover:border-orange-500/50 flex items-center justify-center text-white/40 hover:text-white transition-all hover:bg-orange-500/10"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => { next(); resetAutoplay() }}
          className="w-10 h-10 rounded-xl border border-[#3D2218] hover:border-orange-500/50 flex items-center justify-center text-white/40 hover:text-white transition-all hover:bg-orange-500/10"
        >
          <ChevronRight size={18} />
        </button>

        <div className="flex items-center gap-1.5 ml-2">
          {STEPS.map((_, i) => (
            <button
              key={i}
              onClick={() => { goTo(i); resetAutoplay() }}
              className={`rounded-full transition-all duration-300 ${i === current ? 'w-7 h-2 bg-orange-500' : 'w-2 h-2 bg-[#3D2218] hover:bg-[#5C3525]'}`}
            />
          ))}
        </div>

        <span className="ml-auto text-xs text-white/25 font-mono">{current + 1}/{STEPS.length}</span>
      </div>
    </div>
  )
}

export default function DemoSection() {
  return (
    <section id="como-funciona" className="relative py-20 overflow-x-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0905] via-[#1A0F0A]/40 to-[#0F0905]" />

      <div className="relative max-w-4xl mx-auto px-6 flex flex-col gap-10">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-[#1A0F0A]/50 mb-4">
            <span className="text-[10px] font-semibold tracking-widest uppercase text-white/40">Demonstração passo a passo</span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-semibold text-white tracking-[-0.03em]">
            Veja Como Funciona
          </h2>
          <p className="text-white/30 text-sm mt-2">Arraste para navegar entre os passos</p>
        </div>

        <MotionCarousel />
      </div>

      <SectionArrow targetId="instalacao" />
    </section>
  )
}
