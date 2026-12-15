import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { municipios, metricLabels, type MetricKey, type Municipio } from './data/municipios'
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

function formatNumber(n: number): string {
  return n.toLocaleString('es-CO')
}

function formatCOP(n: number): string {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)} mil M`
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(0)} M`
  return `$${formatNumber(n)}`
}

function formatHa(n: number): string {
  return `${formatNumber(Math.round(n))} ha`
}

export default function App() {
  const [activeMetric, setActiveMetric] = useState<MetricKey>('fincas')
  const [selected, setSelected] = useState<Municipio | null>(null)
  const [mapExpanded, setMapExpanded] = useState(false)

  const hero = useReveal<HTMLElement>()
  const about = useReveal<HTMLParagraphElement>()
  const sectionHead = useReveal<HTMLDivElement>()
  const leftCol = useReveal<HTMLDivElement>()
  const rightCol = useReveal<HTMLDivElement>()
  const footer = useReveal<HTMLElement>()

  const totals = useMemo(() => {
    return municipios.reduce(
      (acc, m) => {
        acc.caficultores += m.caficultores
        acc.fincas += m.fincas
        acc.areaCafe += m.areaCafe
        acc.areaTotal += m.areaTotal
        acc.inversion += m.inversion
        return acc
      },
      { caficultores: 0, fincas: 0, areaCafe: 0, areaTotal: 0, inversion: 0 },
    )
  }, [])

  const avgDensity = useMemo(() => {
    const sum = municipios.reduce((s, m) => s + m.densidad, 0)
    return Math.round(sum / municipios.length)
  }, [])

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

          <a className="hero-scroll" href="#cauca-cafetero" aria-label="Ir a la sección Cauca Cafetero">
            <span>Explorar el territorio</span>
            <svg className="hero-scroll-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </section>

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

            <div className="stats-grid">
              <article className="stat-card stat-card-featured">
                <div className="stat-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <p className="stat-value">{formatNumber(totals.caficultores)}</p>
                <p className="stat-label">Caficultores</p>
                <p className="stat-note">familias cafeteras en el departamento</p>
              </article>

              <article className="stat-card">
                <div className="stat-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <p className="stat-value">{formatNumber(totals.fincas)}</p>
                <p className="stat-label">Fincas cafeteras</p>
              </article>

              <article className="stat-card">
                <div className="stat-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21c-4.5-4-7.5-7.5-7.5-11.5a7.5 7.5 0 1115 0c0 4-3 7.5-7.5 11.5z" stroke="currentColor" strokeWidth="1.5"/><path d="M9 10.5c0-1.5 1.2-3 3-3 1 0 1.8.5 2.3 1.2M9.5 13c.5.8 1.4 1.5 2.5 1.5 1.8 0 3-1.5 3-3 0-.5-.1-1-.3-1.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
                </div>
                <p className="stat-value">{formatHa(totals.areaCafe)}</p>
                <p className="stat-label">Área en café</p>
              </article>

              <article className="stat-card">
                <div className="stat-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <p className="stat-value">{formatHa(totals.areaTotal)}</p>
                <p className="stat-label">Área total</p>
              </article>

              <article className="stat-card">
                <div className="stat-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </div>
                <p className="stat-value">{formatCOP(totals.inversion)}</p>
                <p className="stat-label">Inversión</p>
              </article>

              <article className="stat-card">
                <div className="stat-icon">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20h4V10H4v10zm6 0h4V4h-4v16zm6 0h4v-7h-4v7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
                </div>
                <p className="stat-value">{formatNumber(avgDensity)}</p>
                <p className="stat-label">Densidad promedio</p>
                <p className="stat-note">árboles por hectárea</p>
              </article>
            </div>

            <p className="data-note">
              <span className="data-note-dot" aria-hidden="true" />
              Cifras de referencia calculadas a partir de la base de caficultores del Cauca (mock).
            </p>
          </div>

          {/* RIGHT: Municipios Cafeteros / Map */}
          <div className={`panel panel-right reveal ${rightCol.visible ? 'is-visible' : ''}`} ref={rightCol.ref} style={{ ['--reveal-delay' as string]: '0.12s' }}>
            <div className="panel-header panel-header-row">
              <div>
                <span className="panel-tag panel-tag-nature">
                  <span className="panel-tag-dot" />
                  Mapa interactivo
                </span>
                <h3 className="panel-title">Municipios Cafeteros</h3>
                <p className="panel-sub">
                  Selecciona un indicador y haz clic en un municipio para ver su ficha.
                </p>
              </div>
            </div>

            <div className="metric-control">
              <label className="metric-label" htmlFor="metric-select">
                Indicador
              </label>
              <div className="select-wrap">
                <select
                  id="metric-select"
                  className="metric-select"
                  value={activeMetric}
                  onChange={(e) => setActiveMetric(e.target.value as MetricKey)}
                >
                  {METRIC_OPTIONS.map((key) => (
                    <option key={key} value={key}>
                      {metricLabels[key]}
                    </option>
                  ))}
                </select>
                <span className="select-caret" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                </span>
              </div>
              <span className="metric-hint">{municipios.length} municipios</span>
            </div>

            <MapSection
              municipios={municipios}
              activeMetric={activeMetric}
              onSelect={setSelected}
              showExpandButton
              onExpand={() => setMapExpanded(true)}
            />
          </div>
        </div>
      </section>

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
              <h2 className="modal-title map-modal-title">Municipios Cafeteros</h2>
              <p className="modal-subtitle">Explora el indicador por municipio. Haz clic en una burbuja para ver la ficha.</p>
            </div>
            <div className="map-modal-body">
              <div className="metric-control metric-control-modal">
                <label className="metric-label" htmlFor="metric-select-modal">
                  Indicador
                </label>
                <div className="select-wrap">
                  <select
                    id="metric-select-modal"
                    className="metric-select"
                    value={activeMetric}
                    onChange={(e) => setActiveMetric(e.target.value as MetricKey)}
                  >
                    {METRIC_OPTIONS.map((key) => (
                      <option key={key} value={key}>
                        {metricLabels[key]}
                      </option>
                    ))}
                  </select>
                  <span className="select-caret" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                  </span>
                </div>
                <span className="metric-hint">{municipios.length} municipios</span>
              </div>

              <MapSection
                municipios={municipios}
                activeMetric={activeMetric}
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
