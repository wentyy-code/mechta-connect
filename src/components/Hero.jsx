export default function Hero() {
  const go = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center pt-[88px] overflow-hidden grain">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[520px] h-[520px] rounded-full bg-[#F2D9D5]/50 blur-3xl" />
        <div className="absolute bottom-[5%] left-[-8%] w-[420px] h-[420px] rounded-full bg-[#F6E9DD]/80 blur-3xl" />
        <div className="absolute top-[20%] left-[15%] w-[2px] h-[120px] bg-gradient-to-b from-transparent via-[#E6D2CA] to-transparent hidden lg:block" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Text */}
          <div className="lg:col-span-6 pt-8 lg:pt-0 order-2 lg:order-1">
            <div className="reveal">
              <p className="ornament ornament-left mb-8">
                <span>Челябинск</span>
              </p>
            </div>

            <h1 className="reveal reveal-delay-1 font-serif text-[46px] leading-[0.95] sm:text-[60px] md:text-[72px] xl:text-[84px] tracking-[-0.02em] text-[#4A2F2A] max-w-[680px]">
              Сладкие моменты
              <span className="block text-[#C4877F] italic mt-2">начинаются здесь</span>
            </h1>

            <p className="reveal reveal-delay-2 mt-8 text-[16px] sm:text-[18px] leading-[1.8] text-[#6B4A44] max-w-[480px]">
              Десерты, созданные с любовью к каждому кусочку. Место, где вкус встречается с красотой, а обычный день становится чуть теплее.
            </p>

            <div className="reveal reveal-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <a href="#catalog" onClick={(e) => go(e, '#catalog')} className="btn-primary">
                Посмотреть каталог
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="translate-y-[1px]">
                  <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#custom" onClick={(e) => go(e, '#custom')} className="btn-outline">
                Торты на заказ
              </a>
            </div>

            <div className="reveal reveal-delay-4 mt-14 flex items-center gap-10 sm:gap-14">
              <div>
                <p className="font-serif text-[30px] text-[#4A2F2A] leading-none">Ручная</p>
                <p className="mt-2 text-[12px] tracking-[0.16em] uppercase text-[#8A6A64]">работа</p>
              </div>
              <div className="w-px h-10 bg-[#E3D2CB]"></div>
              <div>
                <p className="font-serif text-[30px] text-[#4A2F2A] leading-none">Нежный</p>
                <p className="mt-2 text-[12px] tracking-[0.16em] uppercase text-[#8A6A64]">вкус</p>
              </div>
              <div className="w-px h-10 bg-[#E3D2CB] hidden sm:block"></div>
              <div className="hidden sm:block">
                <p className="font-serif text-[30px] text-[#4A2F2A] leading-none">Тёплая</p>
                <p className="mt-2 text-[12px] tracking-[0.16em] uppercase text-[#8A6A64]">атмосфера</p>
              </div>
            </div>
          </div>

          {/* Image composition */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative">
            <div className="reveal reveal-delay-2 relative mx-auto max-w-[620px] lg:max-w-none">
              {/* Main image */}
              <div className="relative z-10 ml-auto w-[88%] sm:w-[82%] lg:w-[85%] aspect-[4/5] rounded-t-[220px] rounded-b-[24px] overflow-hidden shadow-[0_24px_70px_rgba(74,47,42,0.16)]">
                <img
                  src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1200&q=80"
                  alt="Элегантный торт, оформленный ягодами и цветами"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A2F2A]/15 via-transparent to-transparent"></div>
              </div>

              {/* Secondary image */}
              <div className="absolute left-0 bottom-[8%] z-20 w-[38%] sm:w-[34%] aspect-[3/4] rounded-[140px] rounded-b-[18px] overflow-hidden shadow-[0_18px50px_rgba(74,47,42,0.18)] border-[6px] border-[#FBF6F1] float-slow">
                <img
                  src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=700&q=80"
                  alt="Нежные пирожные с кремом"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Badge */}
              <div className="absolute right-[2%] top-[8%] z-20 bg-[#FBF6F1]/90 backdrop-blur-sm rounded-full px-5 py-5 sm:px-6 sm:py-6 shadow-[0_10px_30px_rgba(74,47,42,0.10)] border border-[#EFE3DD]">
                <div className="text-center">
                  <p className="font-serif text-[22px] sm:text-[26px] leading-none text-[#4A2F2A]">С любовью</p>
                  <p className="mt-1 text-[10px] tracking-[0.22em] uppercase text-[#A07E78]">к деталям</p>
                </div>
              </div>

              {/* Decorative ring */}
              <div className="absolute -right-4 top-[18%] w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-[#E6D2CA] hidden sm:block"></div>
              <div className="absolute left-[10%] -top-4 w-20 h-20 rounded-full border border-[#EBDDD8] hidden lg:block"></div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="hidden lg:flex absolute left-8 bottom-8 items-center gap-4 text-[#A88C86]">
          <div className="w-px h-14 bg-gradient-to-b from-[#D8C2BA] to-transparent"></div>
          <span className="text-[11px] tracking-[0.24em] uppercase">Прокрутите</span>
        </div>
      </div>
    </section>
  )
}
