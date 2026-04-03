import { Instagram, MessageSquare } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/50">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10 items-start">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#E8682A] flex items-center justify-center shadow-[0_0_16px_rgba(232,104,42,0.4)]">
                <span className="text-white font-bold text-sm font-headline">C</span>
              </div>
              <span className="font-headline font-semibold text-white text-sm tracking-tight">
                Claude para Advogados
              </span>
            </div>
            <p className="text-white/25 text-sm leading-relaxed max-w-xs">
              A skill de IA que conversa com você para escrever petições iniciais infalíveis — pagamento único, uso vitalício.
            </p>
          </div>

          {/* Product links */}
          <div className="flex flex-col gap-4">
            <p className="text-white/60 text-xs font-semibold uppercase tracking-widest">Produto</p>
            <div className="flex flex-col gap-2.5">
              {[
                { label: 'Skill de Petição Inicial', href: '#precos' },
                { label: 'Como Funciona', href: '#instalacao' },
                { label: 'FAQ', href: '#faq' },
              ].map(({ label, href }) => (
                <a key={label} href={href} className="text-white/25 text-sm hover:text-white transition-colors">{label}</a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <p className="text-white/60 text-xs font-semibold uppercase tracking-widest">Contato & Suporte</p>
            <div className="flex flex-col gap-2.5">
              {[
                { label: 'Termos de Uso', href: '#' },
                { label: 'Política de Privacidade', href: '#' },
              ].map(({ label, href }) => (
                <a key={label} href={href} className="text-white/25 text-sm hover:text-white transition-colors">{label}</a>
              ))}
              <a
                href="https://instagram.com/claudeparaadvogados"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/25 hover:text-[#E8682A] text-sm transition-colors"
              >
                <Instagram size={14} /> @claudeparaadvogados
              </a>
              <a
                href="https://project-vfzh8.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/25 hover:text-[#E8682A] text-sm transition-colors"
              >
                <MessageSquare size={14} /> Chat Ao-Vivo / Whatsapp
              </a>
            </div>
          </div>

        </div>

        <div className="section-divider my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/15 text-xs">© 2025 Claude para Advogados. Todos os direitos reservados.</p>
          <p className="text-white/10 text-xs">Este produto não é afiliado à Anthropic. Claude é marca registrada da Anthropic.</p>
        </div>
      </div>
    </footer>
  )
}
