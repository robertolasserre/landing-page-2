import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Benefícios', href: '#beneficios' },
    { label: 'Como Usar', href: '#instalacao' },
    { label: 'Preço', href: '#precos' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}>
      <div className={`max-w-6xl mx-auto px-6 transition-all duration-500`}>
        <nav className={`flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500 ${
          scrolled
            ? 'glass-strong shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
            : 'bg-transparent'
        }`}>
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#E8682A] flex items-center justify-center shadow-[0_0_16px_rgba(232,104,42,0.5)]">
              <span className="text-white font-bold text-sm font-headline">C</span>
            </div>
            <span className="font-headline font-semibold text-white text-sm tracking-tight">
              Claude para <span className="text-[#E8682A]">Advogados</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-white/40 hover:text-white transition-colors duration-200 font-medium"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="#precos"
              className="px-5 py-2 rounded-full bg-[#E8682A] hover:bg-[#F07840] text-white font-semibold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(232,104,42,0.3)] hover:shadow-[0_0_30px_rgba(232,104,42,0.45)]"
            >
              Comprar
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white/50 hover:text-white transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mx-6 mt-2 glass-strong rounded-2xl px-6 py-5 flex flex-col gap-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/50 hover:text-white py-2 border-b border-white/5 font-medium transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#precos"
            className="mt-1 py-3 rounded-full bg-[#E8682A] text-white font-semibold text-sm text-center shadow-[0_0_20px_rgba(232,104,42,0.3)]"
            onClick={() => setOpen(false)}
          >
            Comprar
          </a>
        </div>
      )}
    </header>
  )
}
