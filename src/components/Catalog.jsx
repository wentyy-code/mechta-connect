const categories = [
  {
    name: 'Торты',
    description: 'Для праздников и тёплых семейных моментов',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    alt: 'Шоколадный торт с ягодами',
    tall: true,
  },
  {
    name: 'Пирожные',
    description: 'Маленькие десерты с большим характером',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
    alt: 'Ягодное пирожное',
  },
  {
    name: 'Эклеры',
    description: 'Воздушное тесто и нежная начинка',
    image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=900&q=80',
    alt: 'Эклеры с кремом',
  },
  {
    name: 'Круассаны и выпечка',
    description: 'Аромат свежей выпечки с самого утра',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80',
    alt: 'Свежие круассаны',
  },
  {
    name: 'Печенье',
    description: 'Хрустящее дополнение к кофе и чаю',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80',
    alt: 'Домашнее печенье',
  },
  {
    name: 'Десерты',
    description: 'Лёгкие сладости для особого настроения',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
    alt: 'Десерт в стакане',
  },
]

export default function Catalog() {
  const goContacts = (e) => {
    e.preventDefault()
    const el = document.querySelector('#contacts')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="catalog" className="py-20 sm:py-28 bg-[#FBF6F1] relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <p className="ornament ornament-left mb-6 reveal">
              <span>Каталог</span>
            </p>
            <h2 className="reveal reveal-delay-1 font-serif text-[40px] sm:text-[54px] md:text-[62px] leading-[1.02] tracking-[-0.02em] text-[#4A2F2A]">
              Выберите то, <span className="italic text-[#C4877F]">что любите</span>
            </h2>
          </div>
          <p className="reveal reveal-delay-2 text-[15px] leading-[1.8] text-[#6B4A44] max-w-[380px] lg:pb-3">
            Представленные категории — демонстрационная часть концепта. Актуальный ассортимент уточняется у кондитерской.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {categories.map((cat, i) => (
            <article
              key={cat.name}
              className={`reveal reveal-delay-${(i % 4) + 1} group bg-white rounded-[28px] overflow-hidden border border-[#EFE5E0] hover:shadow-[0_18px_50px_rgba(74,47,42,0.10)] transition-all duration-500`}
            >
              <div className="img-zoom relative aspect-[4/3.4] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A2F2A]/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-5 left-5">
                  <span className="inline-block bg-[#FBF6F1]/92 backdrop-blur-sm text-[#4A2F2A] text-[11px] tracking-[0.16em] uppercase font-semibold px-4 py-2 rounded-full">
                    0{i + 1}
                  </span>
                </div>
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-[30px] leading-none text-[#4A2F2A] tracking-wide">
                      {cat.name}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.75] text-[#7A5A54]">
                      {cat.description}
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-[#F0E6E2] flex items-center justify-between">
                  <button
                    onClick={goContacts}
                    className="group/btn inline-flex items-center gap-3 text-[13px] font-semibold tracking-wide text-[#4A2F2A] hover:text-[#C4877F] transition-colors"
                  >
                    <span>Подробнее</span>
                    <span className="w-8 h-8 rounded-full border border-[#DCCBC4] flex items-center justify-center group-hover/btn:border-[#C4877F] group-hover/btn:translate-x-1 transition-all duration-300">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                      </svg>
                    </span>
                  </button>
                  <span className="text-[12px] text-[#B79C96]">Категория</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="reveal mt-10 text-[13px] text-[#9A7F79] leading-relaxed max-w-2xl">
          * Фотографии и названия категорий используются для демонстрации атмосферы будущего сайта и не являются подтверждённым ассортиментом заведения.
        </p>
      </div>
    </section>
  )
}
