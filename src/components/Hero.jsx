import { ChevronDown } from 'lucide-react'
import SectionArrow from './SectionArrow'

export default function Hero() {
  const videoRatio = (946 / 1920) * 100

  return (
    <section id="demo" className="relative py-24 overflow-hidden">

      <div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-10">

        {/* Label */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/8">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/35">
              Veja em ação
            </span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-[-0.035em] text-white">
            ChatGPT ficou no passado.{' '}
            <span className="text-gradient-orange">Agora é com o Claude.</span>
          </h2>
          <p className="text-white/35 text-sm max-w-md">
            Assista como a Skill conduz uma petição do zero em minutos.
          </p>
        </div>

        {/* Video */}
        <div className="w-full glass-strong rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.06)]">
          <div className="relative w-full" style={{ paddingBottom: `${videoRatio}%` }}>
            <video
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src="/assets/videos/demo.mp4" type="video/mp4" />
              <source src="/assets/videos/demo.webm" type="video/webm" />
            </video>
            {/* Subtle overlay gradient at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
          </div>
        </div>

      </div>

      <SectionArrow targetId="instalacao" />
    </section>
  )
}
