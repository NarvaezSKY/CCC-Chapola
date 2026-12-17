import { useEffect, useState } from 'react'
import './App.css'
import { municipios, type MetricKey, type Municipio } from './data/municipios'
import { useReveal } from './hooks/useReveal'
import MapSection from './components/MapSection'
import MunicipioModal from './components/MunicipioModal'

const METRIC_OPTIONS: MetricKey[] = [
  'caficultores',
  'fincas',
  'areaCafe',
  'areaTotal',
  'porcentajeCafeEnvejecido',
  'densidad',
  'inversion',
]


type PageKey = 'cifras' | 'comites-municipales' | 'alianzas' | 'modulo-1' | 'modulo-2'

type MenuItem =
  | { key: PageKey; label: string; kind: 'page' }
  | { key: string; label: string; kind: 'link'; href: string }

const MENU_ITEMS: MenuItem[] = [
  { key: 'quienes-somos', label: 'Quienes Somos', kind: 'link', href: 'https://cauca.federaciondecafeteros.org/quienes-somos/' },
  { key: 'corresponsales', label: 'Corresponsales Cafeteros', kind: 'link', href: 'https://docs.google.com/forms/d/e/1FAIpQLSc26pdb-eoo-bx7lYS1ZHB_W7BdQpPDzX-Iqw88tzOVXtDDeQ/viewform?pli=1' },
  { key: 'comites-municipales', label: 'Comités Municipales', kind: 'page' },
  { key: 'alianzas', label: 'Alianzas y Proyectos', kind: 'page' },
  { key: 'modulo-1', label: 'Módulo 1', kind: 'page' },
  { key: 'modulo-2', label: 'Módulo 2', kind: 'page' },
]

const CAUCA_STATS: { label: string; value: string; icon: 'people' | 'home' | 'area' | 'sprout' | 'old' | 'traditional' | 'calendar' | 'age' | 'density' | 'resistant' | 'women' | 'money' | 'jobs' | 'municipios' | 'sacks' }[] = [
  { label: 'Número de Caficultores', value: '85.079', icon: 'people' },
  { label: 'Número de Fincas', value: '101.681', icon: 'home' },
  { label: 'Total Hectáreas (ha)', value: '86.060,48', icon: 'area' },
  { label: 'Tecnificado Joven (ha)', value: '73.819,24', icon: 'sprout' },
  { label: 'Tecnificado Envejecido (ha)', value: '12.241,24', icon: 'old' },
  { label: 'Tradicional (ha)', value: '0,00', icon: 'traditional' },
  { label: 'Mayor a 12 Años (ha)', value: '7.339,67', icon: 'calendar' },
  { label: 'Edad promedio ponderada (años)', value: '5,59', icon: 'age' },
  { label: 'Densidad promedio ponderada (árb/ha)', value: '5.194', icon: 'density' },
  { label: 'Porc. Variedades Resistentes', value: '91,53%', icon: 'resistant' },
  { label: 'Caficultura en manos de mujeres', value: '35%', icon: 'women' },
  { label: 'Valor de la cosecha', value: '2,8 billones', icon: 'money' },
  { label: 'Empleos agrícolas', value: '65.000', icon: 'jobs' },
  { label: 'Municipios cafeteros', value: '33', icon: 'municipios' },
  { label: 'Sacos de café producidos', value: '1.550.000', icon: 'sacks' },
]

function StatIcon({ kind }: { kind: (typeof CAUCA_STATS)[number]['icon'] }) {
  const common = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const }
  switch (kind) {
    case 'people':
      return <svg {...common}><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
    case 'home':
      return <svg {...common}><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
    case 'area':
      return <svg {...common}><path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/><path d="M9 9h6v6H9z"/></svg>
    case 'sprout':
      return <svg {...common}><path d="M12 21v-8m0 0c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6zm0 0c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6z"/><path d="M9 21h6"/></svg>
    case 'old':
      return <svg {...common}><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="8"/></svg>
    case 'traditional':
      return <svg {...common}><path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/></svg>
    case 'calendar':
      return <svg {...common}><path d="M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z"/><path d="M9 15h2v2H9z"/></svg>
    case 'age':
      return <svg {...common}><path d="M12 8v4l2.5 2.5"/><path d="M7 3h10M7 21h10"/><path d="M7 3a5 5 0 000 9 5 5 0 000 9M17 3a5 5 0 010 9 5 5 0 010 9"/></svg>
    case 'density':
      return <svg {...common}><path d="M4 20h4V10H4v10zm6 0h4V4h-4v16zm6 0h4v-7h-4v7z"/></svg>
    case 'resistant':
      return <svg {...common}><path d="M9 12l2 2 4-5"/><path d="M12 3l7 3v5c0 5-3 7.5-7 9-4-1.5-7-4-7-9V6l7-3z"/></svg>
    case 'women':
      return <svg {...common}><circle cx="12" cy="8" r="3.5"/><path d="M7 21c0-3 2.2-5.5 5-5.5s5 2.5 5 5.5"/><path d="M12 15.5V21m-2-2h4"/></svg>
    case 'money':
      return <svg {...common}><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
    case 'jobs':
      return <svg {...common}><path d="M9 6V5a2 2 0 012-2h2a2 2 0 012 2v1"/><path d="M3 10h18v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8z"/><path d="M3 10a2 2 0 012-2h14a2 2 0 012 2M12 12v2"/></svg>
    case 'municipios':
      return <svg {...common}><path d="M12 21s-7-4.5-7-10.2a7 7 0 1114 0C19 16.5 12 21 12 21z"/><circle cx="12" cy="10" r="2.8"/></svg>
    case 'sacks':
      return <svg {...common}><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"/><path d="M7 7h10l1 12a2 2 0 01-2 2H8a2 2 0 01-2-2L7 7z"/><path d="M9 11h6"/></svg>
    default:
      return null
  }
}

export default function App() {
  const [activeMetric, setActiveMetric] = useState<MetricKey>('fincas')
  const [selected, setSelected] = useState<Municipio | null>(null)
  const [mapExpanded, setMapExpanded] = useState(false)
  const [activePage, setActivePage] = useState<PageKey>('cifras')
  const [pendingScrollToCifras, setPendingScrollToCifras] = useState(false)

  const hero = useReveal<HTMLElement>()
  const about = useReveal<HTMLParagraphElement>()
  const sectionHead = useReveal<HTMLDivElement>()
  const leftCol = useReveal<HTMLDivElement>()
  const rightCol = useReveal<HTMLDivElement>()
  const footer = useReveal<HTMLElement>()


  // Close expanded map on Escape (but only if no municipality modal is on top)
  useEffect(() => {
    if (!mapExpanded || selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMapExpanded(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mapExpanded, selected])

  // Lock scroll when any modal is open
  useEffect(() => {
    const locked = mapExpanded || !!selected
    if (!locked) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mapExpanded, selected])

  useEffect(() => {
    if (activePage === 'cifras' && pendingScrollToCifras) {
      const id = window.requestAnimationFrame(() => {
        document.getElementById('cauca-cafetero')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setPendingScrollToCifras(false)
      })
      return () => window.cancelAnimationFrame(id)
    }
  }, [activePage, pendingScrollToCifras])

  return (
    <div className="app">
      {/* Top accent */}
      <div className="top-accent" aria-hidden="true" />

      {/* HEADER */}
      <header className="header">
        <div className="header-inner">
          <div className="brand-mark">
            <span className="brand-mark-line" />
            <span className="brand-mark-text">Cauca · Colombia</span>
            <span className="brand-mark-line" />
          </div>
        </div>
      </header>

      {/* HERO / LOGOS */}
      <section className={`hero reveal ${hero.visible ? 'is-visible' : ''}`} ref={hero.ref}>
        <div className="hero-bg" aria-hidden="true">
          <img src="/bg-banner.png" alt="" className="hero-bg-img" />
          <div className="hero-bg-overlay" />
        </div>
        <div className="hero-inner">
          <p className="eyebrow">Comité Departamental de Cafeteros del Cauca</p>

          <div className="logos-lockup">
            <figure className="logo-card">
              <img
                src="/logo-ccc.png"
                alt="Logo Comité de Cafeteros del Cauca"
                className="logo-img logo-img-ccc"
              />
              <figcaption className="logo-caption">Comité de Cafeteros del Cauca</figcaption>
            </figure>

            <div className="logos-divider" aria-hidden="true">
              <span className="logos-divider-line" />
              <span className="logos-divider-diamond" />
              <span className="logos-divider-line" />
            </div>

            <figure className="logo-card">
              <img
                src="/chapola-logo.png"
                alt="Logo Chapola"
                className="logo-img logo-img-chapola"
              />
              <figcaption className="logo-caption">Programa Chapola</figcaption>
            </figure>
          </div>

          <div className="hero-rule" aria-hidden="true">
            <span className="hero-rule-line" />
            <span className="hero-rule-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3C7 3 4 7 4 10.5C4 14.5 7.5 17.5 11 18.8V22H13V18.8C16.5 17.5 20 14.5 20 10.5C20 7 17 3 12 3Z" fill="currentColor" opacity="0.9"/>
                <path d="M12 6V16" stroke="#F7F4ED" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            </span>
            <span className="hero-rule-line" />
          </div>

                    <div className={`hero-description-wrap reveal ${about.visible ? 'is-visible' : ''}`} ref={about.ref} style={{ ['--reveal-delay' as string]: '0.15s' }}>
            <p className="hero-description">
              Gestión integral de <strong>planeación</strong>, <strong>seguimiento</strong> y{' '}
              <strong>difusión</strong> de información del Comité de Cafeteros del Cauca y sus comités municipales.
            </p>
          </div>

          <button
            type="button"
            className="hero-scroll"
            aria-label="Ir a Cifras del Cauca"
            onClick={() => {
              if (activePage === 'cifras') {
                document.getElementById('cauca-cafetero')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                return
              }
              setPendingScrollToCifras(true)
              setActivePage('cifras')
            }}
          >
            <span className="hero-scroll-label">Explorar el territorio</span>
            <span className="hero-scroll-hint">Haz click aqui para verificar las <strong>cifras</strong> del Cauca</span>
            <svg className="hero-scroll-arrow" width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </section>

      {/* SECTION MENU */}
      <nav className="section-menu" aria-label="Secciones">
        <div className="section-menu-inner">
          {MENU_ITEMS.map((item) =>
            item.kind === 'link' ? (
              <a
                key={item.key}
                href={item.href}
                className="section-menu-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label}
                <span className="section-menu-external" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <path d="M14 5h5v5M20 5l-9 9M10 5H7a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </a>
            ) : (
              <button
                key={item.key}
                type="button"
                className={`section-menu-btn ${activePage === item.key ? 'is-active' : ''}`}
                onClick={() => setActivePage(item.key)}
                aria-current={activePage === item.key ? 'page' : undefined}
              >
                {item.label}
              </button>
            ),
          )}
        </div>
      </nav>

      {activePage === 'cifras' ? (
      <>
      {/* MAIN SPLIT SECTION */}
      <section className="territorio" id="cauca-cafetero">
        <div className="section-head">
          <div className={`section-head-inner reveal ${sectionHead.visible ? 'is-visible' : ''}`} ref={sectionHead.ref}>
            <p className="eyebrow eyebrow-dark">Territorio cafetero</p>
            <h2 className="section-title">
              El café que mueve <span className="section-title-accent">al Cauca</span>
            </h2>
            <p className="section-lead">
              Una mirada a la caficultura caucana: su gente, su tierra y el esfuerzo que sostiene
              a miles de familias en {municipios.length} municipios del departamento.
            </p>
          </div>
        </div>

        <div className="split">
          {/* LEFT: Cauca Cafetero */}
          <div className={`panel panel-left reveal ${leftCol.visible ? 'is-visible' : ''}`} ref={leftCol.ref}>
            <div className="panel-header">
              <span className="panel-tag">
                <span className="panel-tag-dot" />
                Panorama general
              </span>
              <h3 className="panel-title">Cauca Cafetero</h3>
              <p className="panel-sub">
                Cifras que resumen la fuerza del café en nuestro departamento.
              </p>
            </div>

            <div className="cauca-rank-highlight" aria-label="Posición del Cauca en producción de café">
              <span className="cauca-rank-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M8 21h8m-4-4v4m-5-4h10l1-10H6l1 10zM7 7V4h10v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <p className="cauca-rank-text">
                El Cauca es el <strong>4° productor de café en Colombia</strong>.
              </p>
            </div>

            <div className="stats-grid">
              {CAUCA_STATS.map((stat, index) => (
                <article className={`stat-card ${index === 0 ? 'stat-card-featured' : ''}`} key={stat.label}>
                  <div className="stat-icon">
                    <StatIcon kind={stat.icon} />
                  </div>
                  <p className="stat-value">{stat.value}</p>
                  <p className="stat-label">{stat.label}</p>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT: Municipios Cafeteros / Map */}
          <div className={`panel panel-right reveal ${rightCol.visible ? 'is-visible' : ''}`} ref={rightCol.ref} style={{ ['--reveal-delay' as string]: '0.12s' }}>
            <div className="panel-header panel-header-row">
              <div>
                <span className="panel-tag panel-tag-nature">
                  <span className="panel-tag-dot" />
                  Mapa interactivo
                </span>
                <h3 className="panel-title panel-title-nature">Municipios Cafeteros</h3>
                <p className="panel-sub">
                  Selecciona un indicador y haz clic en un municipio para ver su ficha.
                </p>
              </div>
            </div>

            <MapSection
              municipios={municipios}
              activeMetric={activeMetric}
              onMetricChange={setActiveMetric}
              metricOptions={METRIC_OPTIONS}
              onSelect={setSelected}
              showExpandButton
              onExpand={() => setMapExpanded(true)}
            />
          </div>
        </div>
      </section>
      </>
      ) : (
        <section className="page-placeholder">
          <div className="page-placeholder-inner">
            <p className="page-placeholder-kicker">Módulo informativo</p>
            <h2 className="page-placeholder-title">
              {MENU_ITEMS.find((p) => p.kind === 'page' && p.key === activePage)?.label ?? 'Sección'}
            </h2>
            <div className="page-placeholder-card" role="status" aria-live="polite">
              <span className="page-placeholder-badge">En desarrollo</span>
              <p className="page-placeholder-text">Este módulo no está disponible actualmente.</p>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className={`footer reveal ${footer.visible ? 'is-visible' : ''}`} ref={footer.ref}>
        <div className="footer-inner">
          <div className="footer-brand">
            <img src="/chapola-logo.png" alt="Chapola" className="footer-logo" />
            <div>
              <p className="footer-name">CHAPOLA</p>
            <p className="footer-tagline">Comité de Cafeteros del Cauca</p>
            </div>
          </div>
          <div className="footer-right">
            <p className="footer-text">
              Gestión integral de <strong>planeación</strong>, <strong>seguimiento</strong> y <strong>difusión</strong> de información.
            </p>
            <p className="footer-copy">© {new Date().getFullYear()} Comité de Cafeteros del Cauca. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Expanded map modal */}
      {mapExpanded && (
        <div
          className="modal-overlay map-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mapa ampliado de municipios cafeteros"
          onMouseDown={(e) => { if (e.target === e.currentTarget) setMapExpanded(false) }}
        >
          <div className="modal map-modal">
            <div className="modal-header map-modal-header">
              <div className="modal-header-top">
                <span className="modal-tag">
                  <span className="modal-tag-dot" />
                  Mapa interactivo
                </span>
                <button className="modal-close" onClick={() => setMapExpanded(false)} aria-label="Cerrar mapa">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>
              <h2 className="modal-title map-modal-title panel-title-nature">Municipios Cafeteros</h2>
              <p className="modal-subtitle">Explora el indicador por municipio. Haz clic en una burbuja para ver la ficha.</p>
            </div>
            <div className="map-modal-body">
              <MapSection
                municipios={municipios}
                activeMetric={activeMetric}
                onMetricChange={setActiveMetric}
                metricOptions={METRIC_OPTIONS}
                onSelect={setSelected}
                height={620}
              />
            </div>
          </div>
        </div>
      )}

      <MunicipioModal municipio={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
