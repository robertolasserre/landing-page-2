export default function PetitionStat() {
  return (
    <section className="relative py-14 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0905] via-[#1A0F0A]/80 to-[#0F0905]" />
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 px-8 py-5 rounded-2xl border border-orange-500/20 bg-orange-500/5">
          <div className="flex items-center gap-3">
            <span className="text-4xl font-headline font-bold text-gradient-orange">+750</span>
            <div className="text-left">
              <p className="text-white font-semibold text-base leading-tight">petições geradas</p>
              <p className="text-white/40 text-sm">em apenas 1 semana</p>
            </div>
          </div>
          <div className="hidden sm:block w-px h-10 bg-[#3D2218]" />
          <p className="text-white/40 text-sm max-w-xs text-center sm:text-left">
            Advogados em todo o Brasil já estão usando a Skill para produzir mais rápido.
          </p>
        </div>
      </div>
    </section>
  )
}
