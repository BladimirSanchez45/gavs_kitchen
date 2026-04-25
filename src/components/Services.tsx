import { useState, type ReactNode } from 'react'
import { ArrowIcon } from './icons'
import svcCocinas from '../assets/Cocinas/Cocina1.png'
import svcCloset from '../assets/Closets/closet1.png'
import svcMuebles from '../assets/Muebles/mueble_pecera1.png'
import svcRemodelaciones from '../assets/Muebles/Mueble_Baño1.png'
import svcInteriores from '../assets/Cocinas/Cocina4.png'
import svc3D from '../assets/Cocinas/cocina5.png'

const overlayDark = 'linear-gradient(135deg, rgba(9,9,10,0.7) 0%, rgba(9,9,10,0.55) 50%, rgba(9,9,10,0.85) 100%)'
const bgWith = (img: string) => `${overlayDark}, url(${img}) center/cover no-repeat`

type Service = {
  name: ReactNode
  tag: string
  desc: string
  bg: string
  image: string
  num: string
  rowTitle: string
  rowSub: string
  icon: ReactNode
}

const services: Service[] = [
  {
    name: <>Cocinas<br />Integrales</>,
    tag: 'Servicio 01',
    desc: 'Diseñamos y fabricamos cocinas completas con materiales de primera calidad, maximizando funcionalidad y estética.',
    bg: bgWith(svcCocinas),
    image: svcCocinas,
    num: '01',
    rowTitle: 'Cocinas Integrales',
    rowSub: 'Diseño · Fabricación · Instalación',
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="4" y="14" width="40" height="28" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 20h40M16 20v22M32 20v22M4 26h12M32 26h12" stroke="currentColor" strokeWidth="1.2" />
        <rect x="10" y="6" width="28" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="24" cy="33" r="2" fill="currentColor" opacity="0.6" />
      </svg>
    ),
  },
  {
    name: <>Closets &amp;<br />Armarios</>,
    tag: 'Servicio 02',
    desc: 'Vestidores y armarios de diseño, optimizados para aprovechar al máximo el espacio con acabados de lujo.',
    bg: bgWith(svcCloset),
    image: svcCloset,
    num: '02',
    rowTitle: 'Closets & Armarios',
    rowSub: 'Walk-in · Empotrados · Vestidores',
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="6" y="4" width="36" height="42" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 18h36M6 32h36M18 4v44M30 4v44" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="16" cy="25" r="1.5" fill="currentColor" opacity="0.6" />
        <circle cx="32" cy="25" r="1.5" fill="currentColor" opacity="0.6" />
      </svg>
    ),
  },
  {
    name: <>Muebles<br />a Medida</>,
    tag: 'Servicio 03',
    desc: 'Creamos piezas únicas para cada rincón del hogar: librerías, aparadores, escritorios, barras y más.',
    bg: bgWith(svcMuebles),
    image: svcMuebles,
    num: '03',
    rowTitle: 'Muebles a Medida',
    rowSub: 'Librerías · Aparadores · Barras · Escritorios',
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="4" y="22" width="40" height="20" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 22V14a4 4 0 014-4h16a4 4 0 014 4v8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14 42V32h20v10" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    name: <>Remodelaciones</>,
    tag: 'Servicio 04',
    desc: 'Transformamos espacios completos: cocinas, baños, salas. Gestión integral del proyecto de inicio a fin.',
    bg: bgWith(svcRemodelaciones),
    image: svcRemodelaciones,
    num: '04',
    rowTitle: 'Remodelaciones',
    rowSub: 'Cocinas · Baños · Salas · Espacios completos',
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <path d="M8 40V20L24 8l16 12v20" stroke="currentColor" strokeWidth="1.5" />
        <rect x="18" y="28" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.2" />
        <path d="M4 22l20-14 20 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: <>Diseño de<br />Interiores</>,
    tag: 'Servicio 05',
    desc: 'Servicio completo: paletas de color, materiales, iluminación y distribución para espacios excepcionales.',
    bg: bgWith(svcInteriores),
    image: svcInteriores,
    num: '05',
    rowTitle: 'Diseño de Interiores',
    rowSub: 'Color · Materiales · Iluminación · Distribución',
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.5" />
        <path d="M14 30c0-6 4-10 10-10s10 4 10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M24 14v-4M16 17l-3-3M32 17l3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: <>Consultoría<br />3D</>,
    tag: 'Servicio 06',
    desc: 'Visualiza tu proyecto antes de fabricarlo con renders 3D fotorrealistas y recorridos virtuales.',
    bg: bgWith(svc3D),
    image: svc3D,
    num: '06',
    rowTitle: 'Consultoría 3D',
    rowSub: 'Renders · Recorridos virtuales · Planimetría',
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <rect x="4" y="8" width="40" height="32" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 16h40M4 24h40M16 8v32M32 8v32" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <circle cx="24" cy="20" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 36h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function Services() {
  const [active, setActive] = useState(0)

  return (
    <section id="services">
      <div className="services-inner">
        <div className="services-header">
          <span className="section-label reveal">Nuestros Servicios</span>
          <h2 className="section-title reveal">
            Todo lo que podemos<br />
            <em style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>crear para ti</em>
          </h2>
          <div className="gold-line reveal" />
        </div>
        <div className="services-layout reveal">
          <div className="services-visual">
            {services.map((svc, i) => (
              <div key={i} className={`svc-panel${active === i ? ' active' : ''}`}>
                <div className="svc-panel-bg" style={{ background: svc.bg }} />
                <div className="svc-panel-icon">{svc.icon}</div>
                <div className="svc-panel-name">{svc.name}</div>
                <div className="svc-panel-tag">{svc.tag}</div>
                <div className="svc-panel-desc">{svc.desc}</div>
                <div className="svc-panel-num">{svc.num}</div>
              </div>
            ))}
          </div>
          <div className="services-list">
            {services.map((svc, i) => (
              <div
                key={i}
                className={`svc-row${active === i ? ' active' : ''}`}
                style={{ ['--svc-img' as string]: `url(${svc.image})` }}
                onMouseEnter={() => setActive(i)}
              >
                <span className="svc-row-num">{svc.num}</span>
                <div className="svc-row-content">
                  <div className="svc-row-title">{svc.rowTitle}</div>
                  <div className="svc-row-sub">{svc.rowSub}</div>
                </div>
                <div className="svc-row-arrow"><ArrowIcon /></div>
              </div>
            ))}
            <div className="svc-cta-row">
              <a href="#contact" className="btn btn-gold" style={{ fontSize: 11 }}>Solicitar cotización</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
