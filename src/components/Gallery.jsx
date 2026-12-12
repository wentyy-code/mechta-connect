import { useEffect, useState } from 'react'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Ягодный торт в разрезе',
    span: 'md:col-span-2 md:row-span-2',
    aspect: 'aspect-[4/5] md:aspect-auto md:h-full',
  },
  {
    src: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80',
    alt: 'Пончики с глазурью',
    span: '',
    aspect: 'aspect-[4/5]',
  },
  {
    src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
    alt: 'Свежая выпечка на витрине',
    span: '',
    aspect: 'aspect-[4/5]',
  },
  {
    src: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&w=900&q=80',
    alt: 'Макаруны нежных оттенков',
    span: '',
    aspect: 'aspect-[4/5]',
  },
  {
    src: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80',
    alt: 'Праздничный торт со свечой',
    span: '',
    aspect: 'aspect-[4/5]',
  },
  {
    src: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=1200&q=80',
    alt: 'Шоколадный десерт с кремом',
    span: 'md:col-span-2',
    aspect: 'aspect-[4/4.2] md:aspect-[16/8.5]',
  },
]

export default function Gallery() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % photos.length)
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + photos.length) % photos.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  const open = (index) => setActive(index)
  const close = () => setActive(null)
  const prev = (e) => { e.stopPropagation(); setActive((i) => (i - 1 + photos.length) % photos.length) }
  const next = (e) => { e.stopPropagation(); setActive((i) => (i + 1) % photos.length) }

  return (
    <section className="py-20 sm:py-28 bg-[#F6EFEB]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <p className="reveal ornament ornament-left mb-6">
              <span>Галерея</span>
            </p>
            <h2 className="reveal reveal-delay-1 font-serif text-[40px] sm:text-[54px] md:text-[62px] leading-[1.02] tracking-[-0.02em] text-[#4A2F2A]">
              Немного сладкой
              <span className="block italic text-[#C4877F]">эстетики</span>
            </h2>
          </div>
          <p className="reveal reveal-delay-2 text-[15px] leading-[1.8] text-[#6B4A44] max-w-[360px] md:pb-2">
            Визуальное настроение будущего сайта. Фотографии подобраны как демонстрация стиля и атмосферы.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 auto-rows-[180px] sm:auto-rows-[220px] md:auto-rows-[240px]">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              onClick={() => open(i)}
              className={`reveal reveal-delay-${(i % 4) + 1} group relative rounded-[24px] overflow-hidden img-zoom text-left ${photo.span} ${photo.aspect} min-h-0`}
              aria-label={`Открыть фото: ${photo.alt}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-[#4A2F2A]/0 group-hover:bg-[#4A2F2A]/20 transition-colors duration-500" />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                <span className="text-white text-[13px] font-medium tracking-wide drop-shadow-sm pr-4">
                  {photo.alt}
                </span>
                <span className="w-10 h-10 rounded-full bg-white/90 text-[#4A2F2A] flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14m-7-7h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[80] bg-[#2A1A17]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 lightbox-backdrop"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фотографии"
        >
          <button
            onClick={close}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
            aria-label="Закрыть"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
          </button>

          <button
            onClick={prev}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
            aria-label="Предыдущее фото"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M15 19 8 12l7-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <button
            onClick={next}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
            aria-label="Следующее фото"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <div className="relative max-w-5xl w-full max-h-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[active].src.replace('w=1200', 'w=1600').replace('w=900', 'w=1600')}
              alt={photos[active].alt}
              className="max-h-[78svh] w-auto max-w-full object-contain rounded-[10px] shadow-2xl"
            />
            <div className="mt-5 flex items-center justify-between w-full max-w-[720px] gap-4 text-white/85 px-1">
              <p className="text-[14px] sm:text-[15px] font-serif tracking-wide">{photos[active].alt}</p>
              <p className="text-[12px] tracking-[0.2em] uppercase text-white/60 whitespace-nowrap">
                {active + 1} / {photos.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
