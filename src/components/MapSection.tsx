import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MapContainer, TileLayer, Marker, Tooltip, ZoomControl, GeoJSON, useMap } from 'react-leaflet'
import { divIcon, type LatLngExpression } from 'leaflet'
import { PiCoffeeBeanFill } from 'react-icons/pi'
import { metricLabels, metricUnits, type MetricKey, type Municipio } from '../data/municipios'
import caucaGeo from '../data/cauca.json'

type Props = {
  municipios: Municipio[]
  activeMetric: MetricKey
  onMetricChange: (metric: MetricKey) => void
  metricOptions: MetricKey[]
  onSelect: (m: Municipio) => void
  height?: number
  onExpand?: () => void
  showExpandButton?: boolean
}

const CAUCA_CENTER: LatLngExpression = [2.45, -76.6]
const DEFAULT_ZOOM = 8
const FOCUS_ZOOM = 11

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

const COFFEE_LIGHT = { r: 186, g: 122, b: 74 } // min: café claro (contrasta en el mapa)
const COFFEE_DARK = { r: 115, g: 50, b: 28 } // max: Café Bebida #73321C

// Coffee intensity scale: light roast -> Café Bebida.
function coffeeColorFor(t: number): string {
  const r = Math.round(lerp(COFFEE_LIGHT.r, COFFEE_DARK.r, t))
  const g = Math.round(lerp(COFFEE_LIGHT.g, COFFEE_DARK.g, t))
  const b = Math.round(lerp(COFFEE_LIGHT.b, COFFEE_DARK.b, t))
  return `rgb(${r}, ${g}, ${b})`
}

const COFFEE_DARK_HEX = '#73321C'

function beanIcon(color: string, size: number, hovered: boolean) {
  const px = hovered ? size + 6 : size
  const html = renderToStaticMarkup(
    <PiCoffeeBeanFill
      style={{
        color,
        width: '100%',
        height: '100%',
        filter: hovered
          ? 'drop-shadow(0 2px 4px rgba(31,31,31,0.35))'
          : 'drop-shadow(0 1px 2px rgba(31,31,31,0.2))',
      }}
    />,
  )
  return divIcon({
    html,
    className: `coffee-bean-icon${hovered ? ' is-hovered' : ''}`,
    iconSize: [px, px],
    iconAnchor: [px / 2, px / 2],
    tooltipAnchor: [0, -(px / 2) + 2],
  })
}

function formatMetricValue(metric: MetricKey, value: number): string {
  if (metric === 'inversion') {
    if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)} mil M`
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(0)} M`
    return `$${value.toLocaleString('es-CO')}`
  }
  if (metric === 'porcentajeCafeEnvejecido') {
    return `${(value * 100).toFixed(0)}%`
  }
  if (metric === 'areaCafe' || metric === 'areaTotal') {
    return `${Math.round(value).toLocaleString('es-CO')} ha`
  }
  if (metric === 'densidad') {
    return `${value.toLocaleString('es-CO')} ?rb/ha`
  }
  return value.toLocaleString('es-CO')
}

function normalizeText(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function MapViewController({
  municipios,
  height,
  focus,
}: {
  municipios: Municipio[]
  height?: number
  focus: Municipio | null
}) {
  const map = useMap()
  useEffect(() => {
    const t = setTimeout(() => map.invalidateSize(), 100)
    return () => clearTimeout(t)
  }, [map, municipios, height])

  useEffect(() => {
    if (focus) {
      map.setView([focus.lat, focus.lng], FOCUS_ZOOM, { animate: true })
    } else {
      map.setView(CAUCA_CENTER, DEFAULT_ZOOM, { animate: true })
    }
  }, [map, focus])

  return null
}

export default function MapSection({
  municipios,
  activeMetric,
  onMetricChange,
  metricOptions,
  onSelect,
  height = 540,
  onExpand,
  showExpandButton,
}: Props) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [filter, setFilter] = useState<string>('all')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const comboRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const listId = useId()

  const sortedMunicipios = useMemo(() => {
    return [...municipios].sort((a, b) => a.municipio.localeCompare(b.municipio, 'es'))
  }, [municipios])

  const filteredMunicipios = useMemo(() => {
    const nq = normalizeText(query)
    if (!nq) return sortedMunicipios
    return sortedMunicipios.filter((m) => normalizeText(m.municipio).includes(nq))
  }, [sortedMunicipios, query])

  const focusMunicipio = useMemo(() => {
    if (filter === 'all') return null
    return municipios.find((m) => m.municipio === filter) ?? null
  }, [filter, municipios])

  const visibleMunicipios = useMemo(() => {
    if (filter === 'all') return municipios
    return municipios.filter((m) => m.municipio === filter)
  }, [filter, municipios])

  const { min, max } = useMemo(() => {
    const values = municipios.map((m) => m[activeMetric] as number)
    return { min: Math.min(...values), max: Math.max(...values) }
  }, [municipios, activeMetric])

  const getT = (value: number) => {
    if (max === min) return 0.5
    return (value - min) / (max - min)
  }

  const getSize = (value: number) => {
    const t = getT(value)
    return Math.round(lerp(20, 44, t))
  }

  // Close dropdown on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!comboRef.current) return
      if (!comboRef.current.contains(e.target as Node)) {
        setOpen(false)
        setActiveIndex(-1)
        // If user typed something that isn't a selected municipality, keep query as-is
        // but don't force a selection. If filter is active, keep showing its name.
        if (filter !== 'all') {
          setQuery(filter)
        }
      }
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [filter])

  const selectMunicipio = (name: string) => {
    setFilter(name)
    setQuery(name === 'all' ? '' : name)
    setOpen(false)
    setActiveIndex(-1)
    if (name !== 'all') {
      const m = municipios.find((x) => x.municipio === name)
      if (m) onSelect(m)
    }
  }

  const clearFilter = () => {
    setFilter('all')
    setQuery('')
    setOpen(false)
    setActiveIndex(-1)
    inputRef.current?.focus()
  }

  const handleInputChange = (value: string) => {
    setQuery(value)
    setOpen(true)
    setActiveIndex(-1)
    if (filter !== 'all' && value !== filter) {
      // user is typing a new search; clear the active filter until they pick one
      setFilter('all')
    }
    if (value === '') {
      setFilter('all')
    }
  }

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    const itemsCount = filteredMunicipios.length + 1 // +1 for "Todos"
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setActiveIndex((prev) => (prev + 1) % itemsCount)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setOpen(true)
      setActiveIndex((prev) => (prev <= 0 ? itemsCount - 1 : prev - 1))
    } else if (e.key === 'Enter') {
      if (open && activeIndex >= 0) {
        e.preventDefault()
        if (activeIndex === 0) {
          selectMunicipio('all')
        } else {
          const m = filteredMunicipios[activeIndex - 1]
          if (m) selectMunicipio(m.municipio)
        }
      } else if (open && filteredMunicipios.length === 1) {
        e.preventDefault()
        selectMunicipio(filteredMunicipios[0].municipio)
      }
    } else if (e.key === 'Escape') {
      setOpen(false)
      setActiveIndex(-1)
      if (filter !== 'all') setQuery(filter)
    }
  }

  const showClear = filter !== 'all' || query.length > 0

  return (
    <div className="map-wrap">
      <div className="map-controls">
        <div className="map-filter">
          <label className="map-filter-label" htmlFor={`municipio-search-${listId}`}>
            Municipio
          </label>
          <div className="map-search-combo" ref={comboRef}>
            <div className="map-search-input-wrap">
              <span className="map-search-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M16.2 16.2 21 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
              <input
                id={`municipio-search-${listId}`}
                ref={inputRef}
                type="text"
                className="map-search-input"
                placeholder="Buscar municipio..."
                value={query}
                onChange={(e) => handleInputChange(e.target.value)}
                onFocus={() => setOpen(true)}
                onKeyDown={handleKeyDown}
                role="combobox"
                aria-expanded={open}
                aria-controls={`municipio-list-${listId}`}
                aria-autocomplete="list"
                aria-activedescendant={
                  activeIndex === 0
                    ? `municipio-opt-all-${listId}`
                    : activeIndex > 0 && filteredMunicipios[activeIndex - 1]
                      ? `municipio-opt-${listId}-${activeIndex - 1}`
                      : undefined
                }
                autoComplete="off"
              />
              {showClear && (
                <button
                  type="button"
                  className="map-search-clear"
                  onClick={clearFilter}
                  aria-label="Limpiar búsqueda"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </div>

            {open && (
              <ul className="map-search-list" id={`municipio-list-${listId}`} role="listbox">
                <li
                  id={`municipio-opt-all-${listId}`}
                  role="option"
                  aria-selected={filter === 'all'}
                  className={`map-search-option ${filter === 'all' ? 'is-selected' : ''} ${activeIndex === 0 ? 'is-active' : ''}`}
                  onMouseDown={(e) => { e.preventDefault(); selectMunicipio('all') }}
                  onMouseEnter={() => setActiveIndex(0)}
                >
                  <span className="map-search-option-name">Todos los municipios</span>
                  <span className="map-search-option-count">{municipios.length}</span>
                </li>
                {filteredMunicipios.length === 0 ? (
                  <li className="map-search-empty" aria-live="polite">
                    No se encontraron municipios
                  </li>
                ) : (
                  filteredMunicipios.map((m, idx) => {
                    const optionIndex = idx + 1
                    const isSelected = filter === m.municipio
                    return (
                      <li
                        key={m.municipio}
                        id={`municipio-opt-${listId}-${idx}`}
                        role="option"
                        aria-selected={isSelected}
                        className={`map-search-option ${isSelected ? 'is-selected' : ''} ${activeIndex === optionIndex ? 'is-active' : ''}`}
                        onMouseDown={(e) => { e.preventDefault(); selectMunicipio(m.municipio) }}
                        onMouseEnter={() => setActiveIndex(optionIndex)}
                      >
                        <span className="map-search-option-name">{m.municipio}</span>
                      </li>
                    )
                  })
                )}
              </ul>
            )}
          </div>
          {filter !== 'all' && (
            <button type="button" className="map-filter-clear" onClick={clearFilter}>
              Ver todos
            </button>
          )}
        </div>

        <div className="metric-control">
          <label className="metric-label" htmlFor={`metric-select-${listId}`}>
            Indicador
          </label>
          <div className="select-wrap">
            <select
              id={`metric-select-${listId}`}
              className="metric-select"
              value={activeMetric}
              onChange={(e) => onMetricChange(e.target.value as MetricKey)}
            >
              {metricOptions.map((key) => (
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
      </div>

      <div className="map-canvas" style={{ minHeight: height, height }}>
        {showExpandButton && onExpand && (
          <button type="button" className="map-expand-btn" onClick={onExpand} aria-label="Ver mapa m?s grande">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Ver mapa grande</span>
          </button>
        )}
        <MapContainer
          center={CAUCA_CENTER}
          zoom={DEFAULT_ZOOM}
          scrollWheelZoom={false}
          zoomControl={false}
          className="leaflet-container-custom"
          style={{ height }}
        >
          <MapViewController municipios={municipios} height={height} focus={focusMunicipio} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ZoomControl position="bottomright" />
          <GeoJSON
            data={caucaGeo as any}
            style={{
              color: COFFEE_DARK_HEX,
              weight: 2,
              fillColor: COFFEE_DARK_HEX,
              fillOpacity: 0.1,
              interactive: false,
            }}
          />

          {visibleMunicipios.map((m) => {
            const value = m[activeMetric] as number
            const t = getT(value)
            const size = getSize(value)
            const isHovered = hovered === m.municipio
            const icon = beanIcon(coffeeColorFor(t), size, isHovered)
            return (
              <Marker
                key={m.municipio}
                position={[m.lat, m.lng]}
                icon={icon}
                zIndexOffset={isHovered ? 1000 : 0}
                eventHandlers={{
                  mouseover: () => setHovered(m.municipio),
                  mouseout: () => setHovered(null),
                  click: () => onSelect(m),
                }}
              >
                <Tooltip
                  direction="bottom"
                  offset={[0, 2]}
                  opacity={1}
                  permanent
                  className="municipio-label"
                >
                  <span className="municipio-label-text">{m.municipio}</span>
                </Tooltip>
              </Marker>
            )
          })}
        </MapContainer>

        {/* Hover info pill */}
        <div className={`map-hover-pill ${hovered ? 'is-visible' : ''}`} aria-live="polite">
          {hovered ? (() => {
            const m = municipios.find((x) => x.municipio === hovered)
            if (!m) return null
            const value = m[activeMetric] as number
            return (
              <>
                <span className="map-hover-pill-name">{m.municipio}</span>
                <span className="map-hover-pill-sep" />
                <span className="map-hover-pill-metric">
                  {metricLabels[activeMetric]}: <strong>{formatMetricValue(activeMetric, value)}</strong>
                </span>
                <span className="map-hover-pill-cta">Clic para ver ficha</span>
              </>
            )
          })() : <span>&nbsp;</span>}
        </div>
      </div>

      <div className="map-legend" aria-label="Leyenda del mapa">
        <div className="legend-top">
          <span className="legend-title">{metricLabels[activeMetric]}</span>
          <span className="legend-unit">{metricUnits[activeMetric] ? `(${metricUnits[activeMetric]})` : '\u00A0'}</span>
        </div>
        <div className="legend-bar-wrap">
          <span className="legend-end">{formatMetricValue(activeMetric, min)}</span>
          <div className="legend-bar" aria-hidden="true">
            <span className="legend-bar-fill" />
          </div>
          <span className="legend-end">{formatMetricValue(activeMetric, max)}</span>
        </div>
        <div className="legend-caption">
          <span className="legend-caption-item"><span className="swatch swatch-low" /> Menor</span>
          <span className="legend-caption-item"><span className="swatch swatch-high" /> Mayor</span>
        </div>
      </div>

      <p className="map-footnote">
        El tamaño y el color de cada grano reflejan el valor del indicador seleccionado.
      </p>
    </div>
  )
}
