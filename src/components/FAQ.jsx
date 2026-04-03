import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'Como funciona a instalação da Skill?',
    a: 'Abra a barra lateral, em seguida acesse Habilidades, clique em Adicionar nova habilidade e faça upload do produto que você comprou. Temos também vídeo tutorial e suporte ao vivo caso precise de ajuda.',
  },
  {
    q: 'Preciso ter o Claude Pro para usar a Skill?',
    a: 'Não, o Claude Pro não é necessário para executar a Skill de Petição Inicial. A Skill funciona com o plano gratuito e com os planos pagos do Claude. Você pode começar agora sem precisar de assinatura adicional.',
  },
  {
    q: 'A petição sai 100% pronta para protocolar?',
    a: 'A petição sai estruturada, fundamentada e formatada em ABNT. Como qualquer ferramenta de IA, recomendamos revisão do advogado antes do protocolo — você é o responsável técnico. A Skill elimina 90% do trabalho; os 10% finais são sua revisão profissional.',
  },
  {
    q: 'Posso usar em mais de um computador?',
    a: 'Sim! A Skill fica vinculada à sua conta do Claude, então você acessa de qualquer dispositivo onde fizer login — computador, notebook, tablet ou celular.',
  },
  {
    q: 'Isso é assinatura ou pagamento único?',
    a: 'Pagamento único, sem recorrência. Você paga R$ 59,95 uma vez e usa para sempre. Não há cobrança mensal, anual ou qualquer outra surpresa.',
  },
  {
    q: 'Tem garantia? E se eu não gostar?',
    a: 'Sim! Oferecemos 7 dias de garantia incondicional. Se por qualquer motivo você não ficar satisfeito nos primeiros 7 dias, devolvemos 100% do valor sem perguntas.',
  },
]

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div
      className={`rounded-2xl overflow-hidden transition-all duration-300 ${
        isOpen
          ? 'glass-orange shadow-[0_0_30px_rgba(232,104,42,0.08)]'
          : 'glass hover:bg-white/[0.05]'
      }`}
    >
      <button
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        onClick={onToggle}
      >
        <span className={`font-medium text-sm transition-colors ${isOpen ? 'text-white' : 'text-white/50'}`}>
          {faq.q}
        </span>
        <ChevronDown
          size={17}
          className={`flex-shrink-0 transition-all duration-300 ${
            isOpen ? 'rotate-180 text-[#E8682A]' : 'text-white/20'
          }`}
        />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="px-5 pb-5 text-white/40 text-sm leading-relaxed border-t border-white/5 pt-4">
          {faq.a}
        </p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="relative py-28">
      <div className="max-w-3xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/8">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/35">FAQ</span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-[-0.035em] text-white">
            Perguntas frequentes
          </h2>
          <p className="text-white/30 text-sm">
            Ainda tem dúvidas?{' '}
            <a
              href="https://project-vfzh8.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8682A] hover:text-[#F07840] transition-colors"
            >
              Fale com a gente
            </a>
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
