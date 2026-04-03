import { Instagram, Mail, MessageSquare } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-[#3D2218]/50 bg-[#0F0905]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white font-bold text-sm">C</div>
              <span className="font-headline font-semibold text-white text-sm leading-tight">Claude para Advogados</span>
            </div>
            <p className="text-white/30 text-sm leading-relaxed max-w-xs">
              A skill de IA que conversa com você para escrever petições iniciais infalíveis — pagamento único, uso vitalício.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-white text-sm font-semibold">Produto</p>
            <div className="flex flex-col gap-2">
              {[
                { label: 'Skill de Petição Inicial', href: '#precos' },
                { label: 'Como Funciona', href: '#como-funciona' },
                { label: 'FAQ', href: '#faq' },
              ].map(({ label, href }) => (
                <a key={label} href={href} className="text-white/30 text-sm hover:text-white transition-colors">{label}</a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-white text-sm font-semibold">Contato & Suporte</p>
            <div className="flex flex-col gap-2">
              {[
                { label: 'Termos de Uso', href: '#' },
                { label: 'Política de Privacidade', href: '#' },
              ].map(({ label, href }) => (
                <a key={label} href={href} className="text-white/30 text-sm hover:text-white transition-colors">{label}</a>
              ))}
            </div>
            <a href="https://instagram.com/claudeparaadvogados" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/30 hover:text-orange-400 text-sm transition-colors">
              <Instagram size={15} /> @claudeparaadvogados
            </a>
            <a href="https://project-vfzh8.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white/30 hover:text-orange-400 text-sm transition-colors">
              <MessageSquare size={15} /> Chat Ao-Vivo / Whatsapp
            </a>
          </div>
        </div>

        <div className="section-divider my-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">© 2025 Claude para Advogados. Todos os direitos reservados.</p>
          <p className="text-white/10 text-xs">Este produto não é afiliado à Anthropic. Claude é marca registrada da Anthropic.</p>
        </div>
      </div>
    </footer>
  )
}
