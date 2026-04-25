const testimonials = [
  {
    initial: 'M', name: 'María González', loc: 'Guadalajara · Cocina Integral',
    text: 'La cocina que nos diseñaron superó todas nuestras expectativas. El nivel de detalle y la calidad de los materiales son impresionantes. Sin duda, la mejor inversión que hemos hecho para nuestro hogar.',
  },
  {
    initial: 'C', name: 'Carlos Rodríguez', loc: 'Zapopan · Walk-In Closet',
    text: 'El equipo de GAV’S fue profesional desde el primer momento. Cumplieron exactamente con los tiempos pactados y el resultado de nuestro vestidor fue absolutamente espectacular.',
  },
  {
    initial: 'A', name: 'Andrea Martínez', loc: 'Guadalajara · Remodelación',
    text: 'Remodelamos toda la planta baja con ellos y el cambio fue total. Su capacidad de escuchar y materializar la visión del cliente es excepcional. Los recomiendo ampliamente.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="test-header">
        <span className="section-label reveal">Testimonios</span>
        <h2 className="section-title reveal">Lo que dicen<br />nuestros clientes</h2>
        <div className="gold-line reveal" />
      </div>
      <div className="test-grid">
        {testimonials.map((t, i) => (
          <div key={i} className={`test-card reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}>
            <div className="test-quote">&ldquo;</div>
            <p className="test-text">{t.text}</p>
            <div className="test-stars">★★★★★</div>
            <div className="test-author">
              <div className="test-avatar">{t.initial}</div>
              <div>
                <div className="test-name">{t.name}</div>
                <div className="test-loc">{t.loc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
