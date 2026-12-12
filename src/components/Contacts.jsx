export default function Contacts() {
  return (
    <section id="contacts" className="py-20 sm:py-28 bg-[#FBF6F1] relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
          {/* Left: contact info */}
          <div className="reveal">
            <p className="ornament ornament-left mb-6">
              <span>Контакты</span>
            </p>
            <h2 className="font-serif text-[40px] sm:text-[54px] leading-[1.04] tracking-[-0.02em] text-[#4A2F2A]">
              Загляните за
              <span className="block italic text-[#C4877F]">чем-то сладким</span>
            </h2>
            <p className="mt-7 text-[16px] leading-[1.9] text-[#6B4A44] max-w-[460px]">
              Мы будем рады видеть вас в кондитерской «Мечта». Свяжитесь с нами, чтобы уточнить детали или просто выбрать настроение к чаепитию.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex gap-5 items-start">
                <div className="w-12 h-12 rounded-full bg-[#F3EAE6] text-[#B4766E] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 21s-6-5.1-6-10a6 6 0 1 1 12 0c0 4.9-6 10-6 10Z" stroke="currentColor" strokeWidth="1.3"/>
                    <circle cx="12" cy="11" r="2.3" stroke="currentColor" strokeWidth="1.3"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[12px] tracking-[0.16em] uppercase text-[#9A7F79] font-semibold">Адрес</p>
                  <p className="mt-1.5 text-[17px] text-[#4A2F2A] leading-snug">Челябинск, ул. Горького, 22</p>
                  <p className="mt-1 text-[13px] text-[#8A716B]">Демонстрационный адрес, требуется подтверждение</p>
                </div>
              </div>

              <div className="flex gap-5 items-start">
                <div className="w-12 h-12 rounded-full bg-[#F3EAE6] text-[#B4766E] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[12px] tracking-[0.16em] uppercase text-[#9A7F79] font-semibold">Телефон</p>
                  <a href="tel:+73517503859" className="mt-1.5 inline-block text-[20px] sm:text-[22px] font-serif text-[#4A2F2A] hover:text-[#C4877F] transition-colors tracking-wide">
                    +7 (351) 750-38-59
                  </a>
                  <p className="mt-1 text-[13px] text-[#8A716B]">Номер для демонстрации, требуется подтверждение</p>
                </div>
              </div>

              <div className="flex gap-5 items-start">
                <div className="w-12 h-12 rounded-full bg-[#F3EAE6] text-[#B4766E] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.3"/>
                    <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[12px] tracking-[0.16em] uppercase text-[#9A7F79] font-semibold">График работы</p>
                  <p className="mt-1.5 text-[17px] text-[#4A2F2A] leading-snug">Ежедневно, 07:30–19:00</p>
                  <p className="mt-1 text-[13px] text-[#8A716B]">Предварительно указанный график, необходимо подтвердить</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="tel:+73517503859" className="btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Позвонить
              </a>
              <a
                href="https://yandex.ru/maps/?text=%D0%A7%D0%B5%D0%BB%D1%8F%D0%B1%D0%B8%D0%BD%D1%81%D0%BA%2C%20%D1%83%D0%BB.%20%D0%93%D0%BE%D1%80%D1%8C%D0%BA%D0%BE%D0%B3%D0%BE%2C%2022"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Открыть на карте
              </a>
            </div>

            {/* 
              ВАЖНО (для владельца/разработчика):
              Контактные данные и часы работы ниже/выше являются демонстрационными
              и требуют подтверждения перед публикацией.
              Адрес: Челябинск, ул. Горького, 22
              Телефон: +7 (351) 750-38-59
              График: ежедневно, 07:30–19:00
            */}
          </div>

          {/* Right: map / visual card */}
          <div className="reveal reveal-delay-2">
            <div className="h-full min-h-[420px] rounded-[32px] overflow-hidden border border-[#EADDD8] bg-[#F3EAE4] relative shadow-[0_16px_50px_rgba(74,47,42,0.08)]">
              {/* Decorative map-like panel */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
                  alt="Чашка кофе и десерт в уютной атмосфере"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A2F2A]/70 via-[#4A2F2A]/25 to-[#4A2F2A]/10"></div>
              </div>

              <div className="relative h-full flex flex-col justify-between p-7 sm:p-9">
                <div className="self-start inline-flex items-center gap-2 bg-[#FBF6F1]/92 backdrop-blur-sm rounded-full px-5 py-3 text-[#4A2F2A] text-[13px] font-medium shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#C4877F]"></span>
                  Челябинск
                </div>

                <div className="max-w-[360px]">
                  <p className="text-[#F6EDEA] text-[12px] tracking-[0.22em] uppercase mb-3">Кондитерская «Мечта»</p>
                  <p className="font-serif text-[38px] sm:text-[46px] leading-[1.05] text-white">
                    Место, куда хочется возвращаться
                  </p>
                  <div className="mt-6 bg-white/12 backdrop-blur-md border border-white/20 rounded-[20px] p-5 text-white/95">
                    <p className="text-[13px] uppercase tracking-[0.14em] text-white/70 mb-2">Адрес</p>
                    <p className="text-[18px] font-serif tracking-wide">ул. Горького, 22</p>
                    <p className="mt-3 text-[13px] text-white/75 leading-relaxed">
                      Блок с картой можно заменить на интерактивную карту после подтверждения точного расположения.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="reveal mt-8 text-[12px] text-[#9A7F79] leading-relaxed">
          * Контакты и часы работы на этой странице указаны как демонстрационные и должны быть подтверждены владельцем перед публикацией.
        </p>
      </div>
    </section>
  )
}
