import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Lightbox from './components/Lightbox'

export default function App() {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery onOpenLightbox={setLightboxImg} />
      <Testimonials />
      <Process />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      <Lightbox src={lightboxImg} onClose={() => setLightboxImg(null)} />
    </>
  )
}
