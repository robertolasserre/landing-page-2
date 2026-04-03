import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Benefícios', href: '#beneficios' },
    { label: 'Como Usar', href: '#como-funciona' },
    { label: 'Preço', href: '#precos' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0F0905]/95 backdrop-blur-md border-b border-[#3D2218]/50' : 'bg-transparent'}`}>
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white font-bold text-sm">C</div>
          <span className="font-headline font-semibold text-white text-sm leading-tight">
            Claude para<br /><span className="text-orange-400">Advogados</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-white/50 hover:text-white transition-colors duration-200">{l.label}</a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="#precos" className="px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-white font-semibold text-sm transition-all duration-200 glow-orange-sm">
            Comprar
          </a>
        </div>

        <button className="md:hidden text-white/50 hover:text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-[#0F0905]/98 backdrop-blur-md border-t border-[#3D2218]/50 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-white/50 hover:text-white py-2 border-b border-[#3D2218]/30" onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#precos" className="mt-2 px-5 py-3 rounded-lg bg-orange-500 text-white font-semibold text-sm text-center" onClick={() => setOpen(false)}>
            Comprar
          </a>
        </div>
      )}
    </header>
  )
}
