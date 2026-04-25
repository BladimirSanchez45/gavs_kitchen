import showroomImg from '../assets/Cocinas/Cocina2.png'

export default function About() {
  return (
    <section id="about">
      <div className="about-img-wrap reveal">
        <img className="about-img" src={showroomImg} alt="Cocina diseñada por GAV'S KITCHEN" />
        <div className="about-badge">
          <div className="about-badge-num">10+</div>
          <div className="about-badge-txt">Años de experiencia</div>
        </div>
        <div className="about-img-frame" />
      </div>
      <div className="about-text">
        <span className="section-label reveal">Sobre nosotros</span>
        <h2 className="section-title reveal">
          Creamos espacios que<br />
          <em style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>inspiran y perduran</em>
        </h2>
        <div className="gold-line left reveal" />
        <p className="reveal">
          En GAV'S KITCHEN · HOME somos especialistas en el diseño y fabricación de cocinas integrales,
          closets, muebles a medida y remodelaciones interiores de alto nivel.
        </p>
        <p className="reveal">
          Cada proyecto es único. Trabajamos de la mano con nuestros clientes para entender su visión,
          sus necesidades y su estilo de vida, para transformarlo en espacios funcionales y estéticamente impecables.
        </p>
        <div className="about-pillars">
          <div className="pillar reveal reveal-delay-1">
            <svg className="pillar-icon" viewBox="0 0 48 48" fill="none">
              <path d="M24 4L44 16V32L24 44L4 32V16L24 4Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="M24 4V44M4 16L44 32M44 16L4 32" stroke="currentColor" strokeWidth="1" opacity="0.4" />
            </svg>
            <h4>Diseño Premium</h4>
            <p>Cada detalle es pensado con precisión y elegancia.</p>
          </div>
          <div className="pillar reveal reveal-delay-2">
            <svg className="pillar-icon" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.5" />
              <path d="M24 12v12l8 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <h4>Entrega a Tiempo</h4>
            <p>Cumplimos plazos sin comprometer la calidad.</p>
          </div>
          <div className="pillar reveal reveal-delay-3">
            <svg className="pillar-icon" viewBox="0 0 48 48" fill="none">
              <path d="M8 40V20l16-12 16 12v20H30V28H18v12H8Z" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <h4>A Tu Medida</h4>
            <p>Soluciones 100% personalizadas para cada espacio.</p>
          </div>
          <div className="pillar reveal reveal-delay-4">
            <svg className="pillar-icon" viewBox="0 0 48 48" fill="none">
              <path d="M20 36l-8-8 2.8-2.8 5.2 5.2 13.2-13.2L36 20l-16 16Z" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <h4>Garantía Total</h4>
            <p>Respaldamos cada trabajo con garantía de calidad.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
