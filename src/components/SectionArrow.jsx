import { ChevronDown } from 'lucide-react'

export default function SectionArrow({ targetId }) {
  return (
    <div className="flex justify-center py-10">
      <button
        onClick={() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })}
        className="group flex items-center justify-center"
        aria-label="Próxima seção"
      >
        <div
          className="animate-bounce w-9 h-9 rounded-full glass border border-white/10 group-hover:border-[#E8682A]/40 flex items-center justify-center transition-all duration-300 group-hover:bg-[#E8682A]/10"
        >
          <ChevronDown size={15} className="text-white/20 group-hover:text-[#E8682A] transition-colors" />
        </div>
      </button>
    </div>
  )
}
