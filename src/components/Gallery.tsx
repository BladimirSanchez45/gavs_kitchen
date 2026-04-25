import { useState } from 'react'
import cocina1 from '../assets/Cocinas/Cocina1.png'
import cocina2 from '../assets/Cocinas/Cocina2.png'
import cocina3 from '../assets/Cocinas/Cocina3.png'
import cocina4 from '../assets/Cocinas/Cocina4.png'
import cocina5 from '../assets/Cocinas/cocina5.png'
import closet1 from '../assets/Closets/closet1.png'
import muebleBano from '../assets/Muebles/Mueble_Baño1.png'
import mueblePecera from '../assets/Muebles/mueble_pecera1.png'
import muebleTele from '../assets/Muebles/mueble_tele1.png'

type GalleryCat = 'all' | 'cocinas' | 'closets' | 'muebles'

type GalleryItem = {
  cat: Exclude<GalleryCat, 'all'>
  catLabel: string
  title: string
  img: string
}

const items: GalleryItem[] = [
  { cat: 'cocinas', catLabel: 'Cocinas', title: 'Cocina Integral en Tonos Cálidos', img: cocina1 },
  { cat: 'closets', catLabel: 'Closets', title: 'Walk-In Closet a Medida', img: closet1 },
  { cat: 'muebles', catLabel: 'Muebles', title: 'Mueble con Pecera Integrada', img: mueblePecera },
  { cat: 'cocinas', catLabel: 'Cocinas', title: 'Cocina Moderna Minimalista', img: cocina2 },
  { cat: 'muebles', catLabel: 'Muebles', title: 'Mueble para Sala de TV', img: muebleTele },
  { cat: 'cocinas', catLabel: 'Cocinas', title: 'Cocina Premium con Isla', img: cocina3 },
  { cat: 'cocinas', catLabel: 'Cocinas', title: 'Cocina Contemporánea', img: cocina4 },
  { cat: 'muebles', catLabel: 'Muebles', title: 'Mueble de Baño', img: muebleBano },
  { cat: 'cocinas', catLabel: 'Cocinas', title: 'Cocina con Acabados de Lujo', img: cocina5 },
]

const filters: GalleryCat[] = ['all', 'cocinas', 'closets', 'muebles']

type Props = {
  onOpenLightbox: (src: string) => void
}

export default function Gallery({ onOpenLightbox }: Props) {
  const [filter, setFilter] = useState<GalleryCat>('all')

  return (
    <section id="gallery">
      <div className="gallery-header">
        <span className="section-label reveal">Portafolio</span>
        <h2 className="section-title reveal">Nuestros trabajos<br />realizados</h2>
        <div className="gold-line reveal" />
        <p className="reveal" style={{ fontSize: 14, color: 'var(--text-dim)', marginTop: 16 }}>
          Cada proyecto refleja nuestra pasión por el detalle y la excelencia
        </p>
      </div>
      <div className="gallery-filters reveal">
        {filters.map((f) => (
          <button
            key={f}
            className={`filter-btn${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'Todos' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <div className="masonry-grid">
        {items.map((item, i) => {
          const visible = filter === 'all' || item.cat === filter
          return (
            <div
              key={i}
              className={`masonry-item${visible ? '' : ' hidden'}`}
              onClick={() => onOpenLightbox(item.img)}
            >
              <img src={item.img} alt={item.title} loading="lazy" />
              <div className="masonry-overlay">
                <div className="masonry-overlay-cat">{item.catLabel}</div>
                <div className="masonry-overlay-title">{item.title}</div>
              </div>
            </div>
          )
        })}
      </div>
      <span className="gallery-hint">← Desliza para ver más →</span>
      <div style={{ textAlign: 'center', marginTop: 40 }}>
        <a href="#contact" className="btn btn-outline reveal">Solicitar cotización de proyecto</a>
      </div>
    </section>
  )
}
