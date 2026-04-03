import { ChevronDown } from 'lucide-react'

export default function SectionArrow({ targetId }) {
  return (
    <div className="flex justify-center py-8">
      <button
        onClick={() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })}
        className="group flex items-center justify-center"
        aria-label="Próxima seção"
      >
        <div className="animate-bounce w-9 h-9 rounded-full border border-white/15 group-hover:border-orange-500/40 flex items-center justify-center transition-colors duration-300 group-hover:bg-orange-500/10">
          <ChevronDown size={16} className="text-white/30 group-hover:text-orange-400 transition-colors" />
        </div>
      </button>
    </div>
  )
}
