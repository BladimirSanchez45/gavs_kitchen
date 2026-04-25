import { useEffect, useState } from 'react'
import { LOGO } from './constants'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMobileOpen(false)

  return (
    <>
      <nav id="main-nav" className={scrolled ? 'scrolled' : ''}>
        <a href="#hero" className="nav-logo">
          <img src={LOGO} alt="GAV'S KITCHEN HOME" />
        </a>
        <ul className="nav-links">
          <li><a href="#about">Nosotros</a></li>
          <li><a href="#services">Servicios</a></li>
          <li><a href="#gallery">Galería</a></li>
          <li><a href="#testimonials">Testimonios</a></li>
          <li><a href="#process">Proceso</a></li>
          <li><a href="#contact">Contacto</a></li>
        </ul>
        <div className="nav-cta">
          <a href="#contact" className="btn btn-outline">Contáctanos</a>
        </div>
        <button className="hamburger" aria-label="Menu" onClick={() => setMobileOpen(true)}>
          <span></span><span></span><span></span>
        </button>
      </nav>

      {mobileOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true">
          <button className="mobile-menu-close" aria-label="Cerrar menú" onClick={close}>×</button>
          <a href="#about" onClick={close}>Nosotros</a>
          <a href="#services" onClick={close}>Servicios</a>
          <a href="#gallery" onClick={close}>Galería</a>
          <a href="#testimonials" onClick={close}>Testimonios</a>
          <a href="#process" onClick={close}>Proceso</a>
          <a href="#contact" onClick={close}>Contacto</a>
        </div>
      )}
    </>
  )
}
