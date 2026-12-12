import { useState, useEffect } from 'react'

const navItems = [
  { label: 'Главная', href: '#hero' },
  { label: 'Каталог', href: '#catalog' },
  { label: 'Торты на заказ', href: '#custom' },
  { label: 'О нас', href: '#about' },
  { label: 'Контакты', href: '#contacts' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onResize = () => { if (window.innerWidth >= 960) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#FBF6F1]/95 backdrop-blur-md shadow-[0_2px_24px_rgba(74,47,42,0.06)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-center justify-between h-[76px] lg:h-[88px]">
          <a href="#hero" onClick={(e) => go(e, '#hero')} className="flex items-baseline gap-2 group relative z-10">
            <span className="font-serif text-[32px] sm:text-[36px] leading-none tracking-wide text-[#4A2F2A]">
              Мечта
            </span>
            <span className="hidden sm:inline-block text-[10px] tracking-[0.28em] uppercase text-[#A07E78] font-semibold translate-y-[-6px]">
              кондитерская
            </span>
          </a>

          <nav className="hidden min-[960px]:flex items-center gap-8 text-[14px] font-medium">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={(e) => go(e, item.href)} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden min-[960px]:block">
            <a
              href="#contacts"
              onClick={(e) => go(e, '#contacts')}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8C7BF] px-6 py-3 text-[13px] font-semibold tracking-wide text-[#4A2F2A] hover:bg-[#4A2F2A] hover:text-[#FBF6F1] hover:border-[#4A2F2A] transition-all duration-300"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8A7A0]"></span>
              Связаться
            </a>
          </div>

          <button
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="min-[960px]:hidden relative z-10 w-11 h-11 flex flex-col items-center justify-center gap-[6px] rounded-full hover:bg-[#F0E6E1] transition-colors"
          >
            <span className={`block h-[1.5px] bg-[#4A2F2A] rounded-full transition-all duration-300 ${open ? 'w-6 rotate-45 translate-y-[7.5px]' : 'w-6'}`} />
            <span className={`block h-[1.5px] bg-[#4A2F2A] rounded-full transition-all duration-300 ${open ? 'w-6 opacity-0' : 'w-5 ml-auto mr-[6px]'}`} />
            <span className={`block h-[1.5px] bg-[#4A2F2A] rounded-full transition-all duration-300 ${open ? 'w-6 -rotate-45 -translate-y-[7.5px]' : 'w-6'}`} />
          </button>
        </div>
      </div>

      <div
        className={`min-[960px]:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'max-h-[480px] border-t border-[#EADDD7]' : 'max-h-0'
        } bg-[#FBF6F1]/98 backdrop-blur-md`}
      >
        <nav className="px-5 sm:px-8 py-6 flex flex-col gap-1">
          {navItems.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => go(e, item.href)}
              className="py-3 text-[16px] text-[#5A3E39] hover:text-[#4A2F2A] flex items-center gap-4 border-b border-[#EFE5E0] last:border-b-0"
            >
              <span className="text-[11px] text-[#C9A9A2] font-medium tracking-wider">0{i + 1}</span>
              <span className="font-serif text-[22px] tracking-wide">{item.label}</span>
            </a>
          ))}
          <a
            href="#contacts"
            onClick={(e) => go(e, '#contacts')}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#4A2F2A] text-[#FBF6F1] px-6 py-4 text-[14px] font-semibold tracking-wide"
          >
            Связаться с нами
          </a>
        </nav>
      </div>
    </header>
  )
}
