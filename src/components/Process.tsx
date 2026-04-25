const steps = [
  { num: '01', title: 'Consulta Inicial', desc: 'Escuchamos tu visión, analizamos el espacio y entendemos tus necesidades y presupuesto.' },
  { num: '02', title: 'Diseño 3D', desc: 'Creamos renders fotorrealistas para que apruebes cada detalle antes de comenzar la fabricación.' },
  { num: '03', title: 'Fabricación', desc: 'Fabricamos con materiales premium, bajo los más altos estándares de calidad artesanal.' },
  { num: '04', title: 'Instalación', desc: 'Nuestro equipo instala con precisión y entregamos el proyecto limpio, terminado y garantizado.' },
]

export default function Process() {
  return (
    <section id="process">
      <div className="process-header">
        <span className="section-label reveal">Cómo trabajamos</span>
        <h2 className="section-title reveal">Nuestro proceso<br />de trabajo</h2>
        <div className="gold-line reveal" />
        <p className="reveal" style={{ fontSize: 14, color: 'var(--text-dim)', marginTop: 16 }}>
          Un proceso claro y transparente del inicio al fin
        </p>
      </div>
      <div className="process-steps">
        {steps.map((s, i) => (
          <div key={i} className={`process-step reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}>
            <div className="step-circle"><span className="step-num">{s.num}</span></div>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
