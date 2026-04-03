import { Check, Shield, Zap } from 'lucide-react'
import SectionArrow from './SectionArrow'

const FEATURES = [
  'Skill de Petição Inicial completa',
  'Uso ilimitado e vitalício',
  'Funciona em todos dispositivos com Claude',
  'Atualizações incluídas',
  'Arquivo .docx com formatação ABNT',
  'Você pode usar seu próprio modelo',
  'Suporte por email e WhatsApp',
]

export default function Pricing() {
  return (
    <section id="precos" className="relative py-28 overflow-x-hidden">

      <div className="max-w-lg mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/8">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/35">Investimento</span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-[-0.035em] text-white">
            Investimento único.
            <br />
            <span className="text-gradient-orange">Sem mensalidade.</span>
          </h2>
          <p className="text-white/30 text-sm">Uma vez comprado, é seu para sempre.</p>
        </div>

        {/* Card */}
        <div className="relative">
          {/* Glow behind card */}
          <div className="absolute inset-0 rounded-3xl bg-[#E8682A]/10 blur-3xl scale-95 pointer-events-none" />

          <div className="relative glass-strong rounded-3xl overflow-hidden shadow-[0_0_0_1px_rgba(232,104,42,0.2),0_32px_80px_rgba(0,0,0,0.5)]">
            {/* Top accent line */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#E8682A]/60 to-transparent" />

            {/* Banner */}
            <div className="bg-[#E8682A]/08 border-b border-[#E8682A]/15 px-6 py-3 text-center">
              <span className="text-[#E8682A] font-headline font-bold text-xs tracking-[0.2em] uppercase">
                Skill de Petição Inicial
              </span>
            </div>

            {/* Body */}
            <div className="px-8 py-8 flex flex-col gap-7 items-center text-center">

              {/* Price */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-2 text-white/25 text-sm">
                  <span className="font-medium">De</span>
                  <span className="line-through font-bold">R$ 119,90</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[#E8682A] text-sm font-bold uppercase tracking-wider">Por</span>
                  <span className="font-headline text-6xl font-black text-gradient-orange leading-none">R$ 59,95</span>
                </div>
                <span className="text-white/20 text-xs tracking-wide">pagamento único · sem recorrência</span>
              </div>

              <div className="w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

              {/* Features */}
              <ul className="flex flex-col gap-3.5 w-full text-left">
                {FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#E8682A] flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(232,104,42,0.6)]">
                      <Check size={11} className="text-white" strokeWidth={3} />
                    </div>
                    <span className="text-white/70 text-sm">{f}</span>
                  </li>
                ))}
              </ul>

              <div className="w-full h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />

              {/* CTA */}
              <a
                href="https://pay.kiwify.com.br/Gkzyy7V"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-5 rounded-full bg-[#E8682A] hover:bg-[#F07840] text-white font-headline font-black text-sm uppercase tracking-widest transition-all duration-300 shadow-[0_0_40px_rgba(232,104,42,0.4),inset_0_1px_0_rgba(255,255,255,0.15)] hover:shadow-[0_0_60px_rgba(232,104,42,0.55)] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center"
              >
                Comprar com 50% OFF
              </a>

            </div>

            {/* Bottom accent line */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-[#E8682A]/25 to-transparent" />
          </div>
        </div>

        {/* Trust bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8 text-xs text-white/30">
          <div className="flex items-center gap-2">
            <Shield size={13} className="text-[#E8682A]" />
            <span>7 dias de garantia</span>
          </div>
          <div className="flex items-center gap-2">
            <Check size={13} className="text-emerald-400" />
            <span>Pagamento seguro</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap size={13} className="text-[#E8682A]" />
            <span>Acesso imediato</span>
          </div>
        </div>

      </div>

      <SectionArrow targetId="prova-social" />
    </section>
  )
}
