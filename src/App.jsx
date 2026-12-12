import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import CustomCake from './components/CustomCake'
import WhyUs from './components/WhyUs'
import Gallery from './components/Gallery'
import Contacts from './components/Contacts'
import Footer from './components/Footer'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useReveal()

  return (
    <div className="min-h-screen bg-[#FBF6F1] text-[#4A2F2A] font-sans overflow-x-hidden">
      {/* 
        ДЕМОНСТРАЦИОННЫЙ КОНЦЕПТ САЙТА.
        Этот сайт не является официальным сайтом кондитерской «Мечта».
        Все тексты, категории, контактные данные и часы работы
        необходимо подтвердить у владельца перед публикацией.
        Цены, составы и ассортимент намеренно не указаны.
      */}
      <Header />
      <main>
        <Hero />
        <Catalog />
        <CustomCake />
        <WhyUs />
        <Gallery />
        <Contacts />
      </main>
      <Footer />
    </div>
  )
}
