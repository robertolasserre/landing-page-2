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
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-lg mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-white tracking-[-0.03em]">
            Investimento único.
            <br />
            <span className="text-gradient-orange">Sem mensalidade.</span>
          </h2>
          <p className="text-white/30 text-sm mt-3">Uma vez comprado, é seu para sempre.</p>
        </div>

        {/* Card */}
        <div className="relative rounded-3xl overflow-hidden border border-orange-500/40 shadow-[0_0_80px_rgba(222,115,76,0.18)]">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

          {/* Top banner — product name */}
          <div className="bg-orange-500/10 border-b border-orange-500/20 px-6 py-3 text-center">
            <span className="text-orange-300 font-headline font-bold text-sm tracking-widest uppercase">
              Skill de Petição Inicial
            </span>
          </div>

          {/* Card body */}
          <div className="bg-gradient-to-b from-[#231510] to-[#1A0F0A] px-8 py-7 flex flex-col gap-6 items-center text-center">

            {/* Price block */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-3">
                <span className="text-white/35 text-sm font-bold uppercase tracking-wider">De</span>
                <span className="text-white/35 text-2xl font-bold line-through">R$ 119,90</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-orange-400 text-sm font-bold uppercase tracking-wider">Por</span>
                <span className="font-headline text-6xl font-black text-gradient-orange leading-none">R$ 59,95</span>
              </div>
              <span className="text-white/25 text-xs">pagamento único · sem recorrência</span>
            </div>

            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#3D2218]/60 to-transparent" />

            {/* Features — centered */}
            <ul className="flex flex-col gap-3 w-full">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 shadow-[0_0_8px_rgba(222,115,76,0.7)]">
                    <Check size={11} className="text-white" />
                  </div>
                  <span className="text-white/80 text-sm font-medium">{f}</span>
                </li>
              ))}
            </ul>

            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#3D2218]/60 to-transparent" />

            {/* CTA */}
            <a
              href="https://pay.kiwify.com.br/Gkzyy7V"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => fbq('track', 'InitiateCheckout')}
              className="inline-flex items-center justify-center w-full py-5 rounded-2xl bg-orange-500 hover:bg-orange-400 text-white font-headline font-black text-sm uppercase tracking-wide transition-all duration-200 glow-orange hover:scale-[1.02] active:scale-[0.98] shadow-[0_8px_30px_rgba(222,115,76,0.35)]"
            >
              Comprar Habilidade com 50% OFF
            </a>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
        </div>

        {/* Trust bar */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-8 text-sm text-white/35">
          <div className="flex items-center gap-2"><Shield size={13} className="text-orange-400" /><span>7 dias de garantia</span></div>
          <div className="flex items-center gap-2"><Check size={13} className="text-green-400" /><span>Pagamento seguro</span></div>
          <div className="flex items-center gap-2"><Zap size={13} className="text-orange-400" /><span>Acesso imediato</span></div>
        </div>
      </div>

      <SectionArrow targetId="prova-social" />
    </section>
  )
}
