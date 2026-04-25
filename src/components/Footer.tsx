import { LOGO, WA_NUMBER, WA_DISPLAY, EMAIL, INSTAGRAM_URL, FACEBOOK_URL } from './constants'
import { WhatsAppIcon } from './icons'

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <img src={LOGO} alt="GAV'S KITCHEN HOME" />
          <p>
            Diseño y fabricación de cocinas, closets, muebles a medida y remodelaciones interiores de alto nivel.
            Tu hogar, nuestra pasión.
          </p>
          <div className="footer-social">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="TikTok" onClick={(e) => e.preventDefault()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M9 12a4 4 0 104 4V4h3a5 5 0 005 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="WhatsApp">
              <WhatsAppIcon size={18} />
            </a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Servicios</h4>
          <ul>
            <li><a href="#services">Cocinas Integrales</a></li>
            <li><a href="#services">Closets / Armarios</a></li>
            <li><a href="#services">Muebles a Medida</a></li>
            <li><a href="#services">Remodelaciones</a></li>
            <li><a href="#services">Diseño de Interiores</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Empresa</h4>
          <ul>
            <li><a href="#about">Sobre Nosotros</a></li>
            <li><a href="#gallery">Portafolio</a></li>
            <li><a href="#process">Proceso</a></li>
            <li><a href="#testimonials">Testimonios</a></li>
            <li><a href="#contact">Contacto</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contacto</h4>
          <ul>
            <li><a href={`tel:+${WA_NUMBER}`}>{WA_DISPLAY}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 GAV'S KITCHEN · HOME · Todos los derechos reservados</p>
        <p style={{ color: 'var(--gold-dim)' }}>Diseño · Fabricación · Instalación</p>
      </div>
    </footer>
  )
}
