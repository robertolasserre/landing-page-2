import { Download, MessageSquare } from 'lucide-react'
import SectionArrow from './SectionArrow'

export default function InstallSection() {
  const videoRatio = (946 / 1920) * 100

  return (
    <section id="instalacao" className="relative py-20 overflow-x-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0905] via-[#1A0F0A]/40 to-[#0F0905]" />

      <div className="relative max-w-4xl mx-auto px-6 flex flex-col gap-10">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-orange-500/20 bg-orange-500/5 mb-4">
            <Download size={11} className="text-orange-400" />
            <span className="text-[10px] font-semibold tracking-widest uppercase text-orange-400">Como instalar</span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-semibold text-white tracking-[-0.03em]">
            Como instalar a Skill no Claude?
          </h2>
          <p className="text-white/40 text-sm mt-2">Processo simples, feito em menos de 2 minutos.</p>
        </div>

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

        <div className="card-warm rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="text-white font-semibold">E se eu não conseguir instalar?</p>
            <p className="text-white/40 text-sm leading-relaxed mt-1">
              Temos suporte via Chat Ao-Vivo e Whatsapp prontos para te ajudar.
            </p>
          </div>
          <a
            href="https://api.whatsapp.com/message/R4XF62VEANBLH1?autoload=1&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-semibold text-sm transition-all duration-200 glow-orange flex-shrink-0"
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
