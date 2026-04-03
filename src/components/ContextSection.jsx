import { AlertTriangle } from 'lucide-react'

export default function ContextSection() {
  return (
    <div className="relative flex flex-col gap-6">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-[#1A0F0A]/50 mb-4">
          <span className="text-[10px] font-semibold tracking-widest uppercase text-white/40">O Mercado Mudou</span>
        </div>
        <h2 className="font-headline text-3xl md:text-4xl font-semibold leading-[1.15] tracking-[-0.03em]">
          <span className="text-white">A inteligência artificial </span>
          <span className="text-gradient-white">mudou.</span>
          <br />
          <span className="text-white/40 text-2xl">O ChatGPT ficou velho.</span>
        </h2>
      </div>

      {/* Problem label */}
      <div className="card-warm rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle size={14} className="text-red-400" />
          <span className="text-xs font-semibold text-red-400 tracking-wide uppercase">Com ChatGPT, Gemini, Copilot</span>
        </div>
        <p className="text-white/40 text-sm leading-relaxed">
          A moda agora não é mais <span className="text-white/60 font-medium">prompt</span>, e sim saber usar as{' '}
          <span className="text-orange-400 font-medium">skills do Claude</span> nas tarefas do cotidiano.
        </p>
      </div>
    </div>
  )
}
