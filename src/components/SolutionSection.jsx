import { Sparkles, Infinity } from 'lucide-react'

export default function SolutionSection() {
  return (
    <div className="relative flex flex-col gap-6">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 mb-4">
          <Sparkles size={12} className="text-orange-400" />
          <span className="text-[10px] font-semibold tracking-widest uppercase text-orange-400">A Solução</span>
        </div>
        <h2 className="font-headline text-3xl md:text-4xl font-semibold leading-[1.15] tracking-[-0.03em]">
          <span className="text-white">A skill de petição inicial </span>
          <span className="text-gradient-orange">não erra.</span>
        </h2>
      </div>

      {/* One-time payment highlight */}
      <div className="card-warm rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-lg bg-orange-500 flex items-center justify-center text-white text-xs font-bold">C</div>
          <span className="text-sm font-semibold text-orange-300">Com Claude + Skill de Petição Inicial</span>
        </div>
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/25 flex items-center justify-center flex-shrink-0">
            <Infinity size={18} className="text-orange-400" />
          </div>
          <div>
            <p className="font-headline font-bold text-white text-base">O melhor? Você só paga uma vez.</p>
            <p className="text-white/40 text-sm mt-1">
              Sem assinatura, sem mensalidade. Compre uma vez e use para sempre.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
