import { Users, ChevronDown } from 'lucide-react'

export default function Hero() {
  const videoRatio = (946 / 1920) * 100

  const scrollToNext = () => {
    document.getElementById('beneficios')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-orange-500/8 rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'radial-gradient(rgba(222,115,76,0.6) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center pt-24 pb-24 max-w-5xl mx-auto px-6 w-full gap-8">
        {/* Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 animate-fade-up">
          <Users size={12} className="text-orange-400" />
          <span className="text-xs text-orange-300 font-medium">2.347 advogados já usam</span>
        </div>

        {/* Headline */}
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-[-0.035em] text-center animate-fade-up" style={{ animationDelay: '0.05s', opacity: 0 }}>
          <span className="text-gradient-white">ChatGPT ficou no passado.</span>
          <br />
          <span className="text-gradient-orange">Agora é com o Claude.</span>
        </h1>

        {/* Video */}
        <div className="w-full animate-fade-up" style={{ animationDelay: '0.15s', opacity: 0 }}>
          <div
            className="relative w-full rounded-2xl overflow-hidden border border-[#3D2218]/60 shadow-[0_20px_60px_rgba(0,0,0,0.6)] bg-[#1A0F0A]"
            style={{ paddingBottom: `${videoRatio}%` }}
          >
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
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#0F0905]/70 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Scroll arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <button
          onClick={scrollToNext}
          className="flex flex-col items-center gap-1 group"
          aria-label="Rolar para próxima seção"
        >
          <span className="text-white/20 text-[10px] font-semibold tracking-widest uppercase group-hover:text-white/40 transition-colors">ver mais</span>
          <div className="w-9 h-9 rounded-full border border-white/15 group-hover:border-orange-500/40 flex items-center justify-center transition-all duration-300 group-hover:bg-orange-500/10"
            style={{ animation: 'bounce 2s infinite' }}>
            <ChevronDown size={16} className="text-white/30 group-hover:text-orange-400 transition-colors" />
          </div>
        </button>
      </div>
    </section>
  )
}
