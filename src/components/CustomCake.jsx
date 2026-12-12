export default function CustomCake() {
  const goContacts = (e) => {
    e.preventDefault()
    const el = document.querySelector('#contacts')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="custom" className="py-20 sm:py-28 bg-[#F3EAE4] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[340px] h-[340px] rounded-full bg-[#ECD9D5]/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-[10%] w-[260px] h-[260px] rounded-full bg-[#F9F2EC] blur-2xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <div className="reveal relative">
            <div className="relative rounded-[32px] overflow-hidden shadow-[0_24px_70px_rgba(74,47,42,0.14)] aspect-[4/5] sm:aspect-[5/5.5]">
              <img
                src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1200&q=80"
                alt="Праздничный торт в нежных тонах"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A2F2A]/25 via-transparent to-transparent"></div>
            </div>

            {/* Floating note */}
            <div className="absolute -bottom-6 -right-2 sm:right-[-24px] sm:-bottom-8 bg-[#FBF6F1] rounded-[24px] p-6 sm:p-7 shadow-[0_16px_40px_rgba(74,47,42,0.12)] border border-[#EFE3DD] max-w-[280px]">
              <p className="font-serif text-[26px] leading-[1.1] text-[#4A2F2A]">
                Создан для вашего момента
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="h-px flex-1 bg-[#E3D2CB]"></span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#D8A7A0]">
                  <path d="M12 21s-7.5-4.35-10.2-8.7C.33 9.96 1.02 7.2 2.88 5.34A5.4 5.4 0 0 1 12 6.24a5.4 5.4 0 0 1 9.12-.9c1.86 1.86 2.55 4.62 1.08 6.96C19.5 16.65 12 21 12 21Z" stroke="currentColor" strokeWidth="1.2"/>
                </svg>
                <span className="h-px flex-1 bg-[#E3D2CB]"></span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:pl-4 pt-6 lg:pt-0">
            <p className="reveal ornament ornament-left mb-6">
              <span>Особенный повод</span>
            </p>
            <h2 className="reveal reveal-delay-1 font-serif text-[40px] sm:text-[54px] md:text-[60px] leading-[1.04] tracking-[-0.02em] text-[#4A2F2A]">
              Торт для вашего
              <span className="block italic text-[#C4877F]">особенного дня</span>
            </h2>
            <p className="reveal reveal-delay-2 mt-8 text-[16px] sm:text-[17px] leading-[1.9] text-[#6B4A44] max-w-[520px]">
              День рождения, свадьба, семейный праздник или просто повод порадовать близких — торт может стать его красивой частью. В этом блоке мы показываем концепцию раздела, где кондитерская могла бы рассказать о возможности индивидуального оформления.
            </p>
            <p className="reveal reveal-delay-2 mt-5 text-[14px] leading-[1.8] text-[#8A6D67] max-w-[520px] border-l-2 border-[#E3CFC9] pl-5">
              Детали заказа, сроки, начинки и варианты оформления — это предложение концепта, которое необходимо согласовать с владельцем кондитерской.
            </p>

            <div className="reveal reveal-delay-3 mt-10 flex flex-wrap items-center gap-5">
              <a href="#contacts" onClick={goContacts} className="btn-primary">
                Узнать подробности
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <div className="flex items-center gap-3 text-[13px] text-[#7A5A54]">
                <span className="w-10 h-10 rounded-full bg-white border border-[#EADDD8] flex items-center justify-center text-[#C4877F]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                    <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.4"/>
                  </svg>
                </span>
                <span>Обсуждение деталей — индивидуально</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
