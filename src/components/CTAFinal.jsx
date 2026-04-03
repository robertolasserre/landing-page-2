import { ArrowRight, Shield, Users, Zap } from 'lucide-react'

export default function CTAFinal() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A0F0A] via-[#0F0905] to-[#1A0F0A]" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-500/8 rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'radial-gradient(rgba(222,115,76,0.8) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }} />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex w-16 h-16 items-center justify-center rounded-2xl bg-orange-500/15 border border-orange-500/30 mb-8 mx-auto">
          <Zap size={28} className="text-orange-400" />
        </div>

        <h2 className="font-headline text-4xl md:text-6xl font-semibold leading-[1.1] tracking-[-0.03em] mb-6">
          <span className="text-white">Pronto para embarcar na melhor IA do mercado</span>
          <br />
          <span className="text-gradient-orange">com a Skill que facilita seu trabalho?</span>
        </h2>

        <p className="text-white/40 text-lg leading-relaxed max-w-2xl mx-auto mb-4">
          Mais de <strong className="text-white">2.347 advogados</strong> já fizeram a mudança. Pague uma vez, use para sempre.
        </p>

        <div className="inline-flex items-center gap-4 mb-10 px-6 py-3 rounded-full border border-orange-500/20 bg-orange-500/5">
          <span className="text-white/30 text-sm line-through">R$ 119,90</span>
          <span className="text-orange-400 font-bold text-2xl font-headline">R$ 59,95</span>
          <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-xs font-bold border border-red-500/30">50% OFF</span>
        </div>

        <div className="flex flex-col items-center gap-4 mb-12">
          <a href="https://pay.kiwify.com.br/Gkzyy7V" target="_blank" rel="noopener noreferrer" onClick={() => fbq('track', 'InitiateCheckout')} className="btn-primary text-xl px-10 py-5 rounded-2xl group gap-3">
            Começar Agora
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </a>
          <div className="flex items-center gap-2 text-white/30 text-sm">
            <Shield size={14} className="text-orange-400" />
            <span>7 dias de garantia incondicional · Acesso imediato · Pagamento único</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 border-t border-[#3D2218]/50">
          <div className="flex items-center gap-2">
            <Users size={14} className="text-orange-400" />
            <span className="text-white/30 text-sm">2.347+ advogados usando</span>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => <span key={i} className="text-orange-400 text-sm">★</span>)}
            <span className="text-white/30 text-sm ml-1">4.9/5</span>
          </div>
        </div>
      </div>
    </section>
  )
}
