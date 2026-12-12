export default function Footer() {
  const go = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const nav = [
    { label: 'Главная', href: '#hero' },
    { label: 'Каталог', href: '#catalog' },
    { label: 'Торты на заказ', href: '#custom' },
    { label: 'О нас', href: '#about' },
    { label: 'Контакты', href: '#contacts' },
  ]

  return (
    <footer className="bg-[#3F2723] text-[#F3EAE6] pt-16 sm:pt-20 pb-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-[42px] leading-none tracking-wide text-[#FBF6F1]">Мечта</span>
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#D9C2BB] font-semibold">кондитерская</span>
            </div>
            <p className="mt-6 text-[15px] leading-[1.9] text-[#D8C9C4] max-w-[360px]">
              Пространство, где сладости становятся маленькими поводами для радости. Демонстрационный концепт сайта для кондитерской в Челябинске.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <span className="inline-flex items-center gap-2 text-[13px] text-[#DCCBC6] border border-white/15 rounded-full px-4 py-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D8A7A0]"></span>
                С любовью к сладким моментам
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <p className="text-[12px] tracking-[0.2em] uppercase text-[#D9BEB7] font-semibold mb-5">Навигация</p>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="text-[15px] text-[#E8DAD6] hover:text-white transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-[#D8A7A0] transition-all duration-300"></span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div className="lg:col-span-4">
            <p className="text-[12px] tracking-[0.2em] uppercase text-[#D9BEB7] font-semibold mb-5">Контакты</p>
            <div className="space-y-4 text-[15px] text-[#E8DAD6]">
              <p className="leading-relaxed">
                <span className="text-[#CDBAB5] block text-[12px] uppercase tracking-[0.14em] mb-1">Адрес</span>
                Челябинск, ул. Горького, 22
              </p>
              <p className="leading-relaxed">
                <span className="text-[#CDBAB5] block text-[12px] uppercase tracking-[0.14em] mb-1">Телефон</span>
                <a href="tel:+73517503859" className="hover:text-white transition-colors">+7 (351) 750-38-59</a>
              </p>
              <p className="leading-relaxed">
                <span className="text-[#CDBAB5] block text-[12px] uppercase tracking-[0.14em] mb-1">График</span>
                Ежедневно, 07:30–19:00
              </p>
            </div>
            <p className="mt-5 text-[12px] text-[#C9B5AF] leading-relaxed">
              Социальные сети будут добавлены после получения официальных ссылок.
            </p>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[13px] text-[#CDBAB5]">
            © {new Date().getFullYear()} Кондитерская «Мечта». Демонстрационный концепт сайта.
          </p>
          <p className="text-[12px] text-[#BFAAA4]">
            Информация на сайте требует подтверждения владельцем.
          </p>
        </div>
      </div>
    </footer>
  )
}
