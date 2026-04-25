import { useState, type FormEvent } from 'react'
import { WhatsAppIcon } from './icons'
import { WA_NUMBER, WA_DISPLAY, EMAIL, LOCATION } from './constants'

export default function Contact() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setState('sending')
    setTimeout(() => setState('sent'), 1200)
  }

  return (
    <section id="contact">
      <div className="contact-wrap">
        <div className="contact-info">
          <span className="section-label reveal">Contacto</span>
          <h2 className="section-title reveal">
            Empieza tu<br />
            <em style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>proyecto hoy</em>
          </h2>
          <div className="gold-line left reveal" />
          <p className="reveal">
            Cuéntanos sobre tu proyecto. Nuestro equipo te contactará en menos de 24 horas con una propuesta personalizada.
          </p>
          <div className="contact-detail reveal">
            <div className="contact-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C9.6 21 3 14.4 3 6c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="contact-detail-text">
              <span>WhatsApp / Teléfono</span>
              <p>{WA_DISPLAY}</p>
            </div>
          </div>
          <div className="contact-detail reveal">
            <div className="contact-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M2 8l10 6 10-6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="contact-detail-text">
              <span>Email</span>
              <p>{EMAIL}</p>
            </div>
          </div>
          <div className="contact-detail reveal">
            <div className="contact-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 13 7 13s7-7.7 7-13c0-3.9-3.1-7-7-7Z" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="contact-detail-text">
              <span>Ubicación</span>
              <p>{LOCATION}</p>
            </div>
          </div>
          <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="wa-btn reveal">
            <WhatsAppIcon />
            Escríbenos por WhatsApp
          </a>
        </div>
        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Nombre completo</label>
              <input type="text" placeholder="Tu nombre" required />
            </div>
            <div className="form-group">
              <label>Teléfono / WhatsApp</label>
              <input type="tel" placeholder={WA_DISPLAY} />
            </div>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="tu@email.com" />
          </div>
          <div className="form-group">
            <label>Tipo de proyecto</label>
            <select defaultValue="">
              <option value="" disabled>Selecciona un servicio</option>
              <option>Cocina Integral</option>
              <option>Closet / Armario</option>
              <option>Muebles a Medida</option>
              <option>Remodelación</option>
              <option>Diseño de Interiores</option>
              <option>Consultoría 3D</option>
              <option>Otro</option>
            </select>
          </div>
          <div className="form-group">
            <label>Cuéntanos tu proyecto</label>
            <textarea
              rows={5}
              placeholder="Describe brevemente lo que necesitas, dimensiones aproximadas, materiales o estilo preferido..."
            />
          </div>
          {state !== 'sent' ? (
            <button
              type="submit"
              className="btn btn-gold"
              style={{ width: '100%', padding: 16 }}
              disabled={state === 'sending'}
            >
              {state === 'sending' ? 'Enviando...' : 'Enviar solicitud'}
            </button>
          ) : (
            <div className="form-success">✓ Mensaje enviado · Te contactaremos pronto</div>
          )}
        </form>
      </div>
    </section>
  )
}
