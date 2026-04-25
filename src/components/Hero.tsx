export default function Hero() {
  const scrollToAbout = () => document.getElementById('about')?.scrollIntoView()

  return (
    <section id="hero">
      <div className="hero-bg" />
      <div className="hero-content">
        <p className="hero-eyebrow">GAV'S KITCHEN · HOME</p>
        <h1 className="hero-title">
          Diseño y fabricación de<br />
          <em>cocinas y muebles</em><br />
          a medida
        </h1>
        <p className="hero-sub">Transformamos tus espacios con elegancia y calidad superior</p>
        <div className="hero-btns">
          <a href="#gallery" className="btn btn-gold">Ver proyectos</a>
          <a href="#contact" className="btn btn-outline">Contáctanos</a>
        </div>
      </div>
      <div className="hero-scroll" onClick={scrollToAbout}>
        <div className="scroll-line" />
        <span></span>
      </div>
    </section>
  )
}
