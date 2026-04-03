import { Zap, BookOpen, Star, MessageSquare } from 'lucide-react'

const BENEFITS = [
  {
    icon: Zap,
    title: 'Economia de Tempo',
    metric: 'Horas → Minutos',
    desc: 'O que levava 3–4 horas de redação e revisão agora leva menos de 30 minutos com a Skill.',
    border: 'border-orange-500/20',
    bg: 'bg-orange-500/5',
    iconColor: 'text-orange-400',
  },
  {
    icon: BookOpen,
    title: 'Fundamentação Automática',
    metric: 'Jurisprudência inclusa',
    desc: 'A Skill pesquisa e insere fundamentos jurídicos, jurisprudência e doutrina relevantes automaticamente.',
    border: 'border-orange-500/20',
    bg: 'bg-orange-500/5',
    iconColor: 'text-orange-400',
  },
  {
    icon: Star,
    title: 'ABNT Perfeita',
    metric: 'Formatação garantida',
    desc: 'Cada petição sai formatada em padrão ABNT, com cabeçalho, estrutura e arquivo .docx pronto.',
    border: 'border-purple-500/20',
    bg: 'bg-purple-500/5',
    iconColor: 'text-purple-400',
  },
  {
    icon: MessageSquare,
    title: 'Conversa Guiada',
    metric: 'Sem prompts complexos',
    desc: 'Você não precisa saber escrever prompts. A Skill faz as perguntas — você apenas responde.',
    border: 'border-orange-500/20',
    bg: 'bg-orange-500/5',
    iconColor: 'text-orange-400',
  },
]

export default function Benefits() {
  return (
    <section id="beneficios" className="relative py-28">
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-[#1A0F0A]/50 mb-4">
            <span className="text-[10px] font-semibold tracking-widest uppercase text-white/40">Por que escolher</span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-semibold text-white tracking-[-0.03em]">
            Tudo que você precisa,<br />
            <span className="text-gradient-orange">sem o que você não precisa.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map(({ icon: Icon, title, metric, desc, border, bg, iconColor }) => (
            <div key={title} className={`relative rounded-2xl p-6 border ${border} ${bg} hover:scale-[1.02] transition-transform duration-200`}>
              <div className={`w-11 h-11 rounded-xl bg-[#1A0F0A] border ${border} flex items-center justify-center mb-4`}>
                <Icon size={20} className={iconColor} />
              </div>
              <div className={`inline-flex items-center px-2 py-0.5 rounded-full border ${border} bg-[#1A0F0A]/60 mb-3`}>
                <span className={`text-[10px] font-semibold tracking-wide ${iconColor}`}>{metric}</span>
              </div>
              <h3 className="font-headline text-lg font-semibold text-white mb-2">{title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="section-divider mt-24" />
      </div>
    </section>
  )
}
