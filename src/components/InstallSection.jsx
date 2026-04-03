import { Download, MessageSquare } from 'lucide-react'
import SectionArrow from './SectionArrow'

export default function InstallSection() {
  const videoRatio = (946 / 1920) * 100

  return (
    <section id="instalacao" className="relative py-24 overflow-x-hidden">

      <div className="max-w-4xl mx-auto px-6 flex flex-col gap-12">

        {/* Header */}
        <div className="text-center flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/8">
            <Download size={11} className="text-[#E8682A]" />
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E8682A]">Como instalar</span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-[-0.035em] text-white">
            Como instalar a Skill no Claude?
          </h2>
          <p className="text-white/35 text-sm">Processo simples, feito em menos de 2 minutos.</p>
        </div>

        {/* Video */}
        <div className="glass-strong rounded-3xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.06)]">
          <div className="relative w-full" style={{ paddingBottom: `${videoRatio}%` }}>
            <video
              id="install-video"
              className="absolute inset-0 w-full h-full object-contain bg-black/50"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/assets/videos/install.mp4" type="video/mp4" />
              <source src="/assets/videos/install.webm" type="video/webm" />
            </video>
          </div>
        </div>

        {/* Support card */}
        <div className="glass rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="flex-1">
            <p className="text-white font-semibold">E se eu não conseguir instalar?</p>
            <p className="text-white/35 text-sm leading-relaxed mt-1">
              Temos suporte via Chat Ao-Vivo e Whatsapp prontos para te ajudar.
            </p>
          </div>
          <a
            href="https://project-vfzh8.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E8682A] hover:bg-[#F07840] text-white font-semibold text-sm transition-all duration-200 shadow-[0_0_24px_rgba(232,104,42,0.3)] hover:shadow-[0_0_36px_rgba(232,104,42,0.45)] flex-shrink-0"
          >
            <MessageSquare size={15} />
            Falar com Suporte
          </a>
        </div>

      </div>

      <SectionArrow targetId="precos" />
    </section>
  )
}
