const features = [
  {
    title: 'Внимание к деталям',
    text: 'Каждый десерт выглядит аккуратно и продуманно — от формы до финального штриха.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3 13.8 8.2 19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
        <path d="M18.5 14l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: 'Красивое оформление',
    text: 'Эстетика, которая делает десерт не только вкусным, но и по-настоящему праздничным.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-9Z" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M8 14s1.2-2 4-2 4 2 4 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M9 9h.01M15 9h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Разнообразие десертов',
    text: 'От торта к празднику до маленькой сладости к кофе — легко найти настроение на любой день.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 8h10l-1 11H8L7 8Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
        <path d="M9 8a3 3 0 1 1 6 0" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M6 11h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: 'Для особенных событий',
    text: 'Сладости, которые помогают сделать важные моменты теплее и запоминающееся.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 21s-7.5-4.35-10.2-8.7C.33 9.96 1.02 7.2 2.88 5.34A5.4 5.4 0 0 1 12 6.24a5.4 5.4 0 0 1 9.12-.9c1.86 1.86 2.55 4.62 1.08 6.96C19.5 16.65 12 21 12 21Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function WhyUs() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FBF6F1]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="reveal ornament ornament-left mb-6">
              <span>Почему выбирают нас</span>
            </p>
            <h2 className="reveal reveal-delay-1 font-serif text-[40px] sm:text-[52px] leading-[1.05] tracking-[-0.02em] text-[#4A2F2A]">
              Красота вкуса
              <span className="block italic text-[#C4877F]">в каждой детали</span>
            </h2>
            <p className="reveal reveal-delay-2 mt-7 text-[15px] leading-[1.9] text-[#6B4A44] max-w-[360px]">
              «Мечта» — название, которое звучит по-домашнему и нежно. Мы отразили это в концепте сайта: спокойные цвета, аппетитные фото и ощущение уюта.
            </p>
            <div className="reveal reveal-delay-3 mt-10 hidden lg:flex items-center gap-4">
              <div className="w-14 h-14 rounded-full border border-[#E3D2CB] flex items-center justify-center text-[#C4877F]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M20 12c0 4.418-3.582 8-8 8s-8-3.582-8-8 3.582-8 8-8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                  <path d="m7 12 3 3 7-8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-[13px] leading-[1.7] text-[#7A5A54] max-w-[220px]">
                Дизайн-концепт, созданный для презентации будущего сайта.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5 sm:gap-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`reveal reveal-delay-${(i % 4) + 1} group bg-white/70 backdrop-blur-sm rounded-[26px] p-7 sm:p-8 border border-[#EFE3DD] hover:bg-white hover:shadow-[0_14px_40px_rgba(74,47,42,0.07)] transition-all duration-400`}
              >
                <div className="w-14 h-14 rounded-[18px] bg-[#F7EEEA] text-[#B4766E] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  {f.icon}
                </div>
                <h3 className="mt-6 font-serif text-[28px] leading-tight text-[#4A2F2A]">
                  {f.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.85] text-[#6F5651]">
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="reveal mt-10 text-[13px] text-[#9A7F79] leading-relaxed max-w-3xl">
          * Формулировки в этом блоке описывают впечатление и ценности бренда в рамках демонстрационного концепта. Подтверждённые факты о производстве, ингредиентах и условиях работы стоит добавить после согласования с владельцем.
        </p>
      </div>
    </section>
  )
}
