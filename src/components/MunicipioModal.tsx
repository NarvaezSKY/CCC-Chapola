import { useEffect } from 'react'
import type { Municipio } from '../data/municipios'
import MunicipioFocusMap from './MunicipioFocusMap'

type Props = {
  municipio: Municipio | null
  onClose: () => void
}

function formatNumber(n: number): string {
  return n.toLocaleString('es-CO')
}

function formatCOP(n: number): string {
  return `$${n.toLocaleString('es-CO')} COP`
}

function formatHa(n: number): string {
  return `${formatNumber(n)} ha`
}

function formatPct(n: number): string {
  return `${(n * 100).toFixed(0)}%`
}

export default function MunicipioModal({ municipio, onClose }: Props) {
  const open = !!municipio

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])



  if (!municipio) return null

  const rows: { label: string; value: string; icon: 'people' | 'home' | 'leaf' | 'map' | 'alert' | 'density' | 'money' }[] = [
    { label: 'Caficultores', value: formatNumber(municipio.caficultores), icon: 'people' },
    { label: 'Fincas', value: formatNumber(municipio.fincas), icon: 'home' },
    { label: 'Área en café', value: formatHa(municipio.areaCafe), icon: 'leaf' },
    { label: 'Área total', value: formatHa(municipio.areaTotal), icon: 'map' },
    { label: '% Café envejecido', value: formatPct(municipio.porcentajeCafeEnvejecido), icon: 'alert' },
    { label: 'Densidad', value: `${formatNumber(municipio.densidad)} árb/ha`, icon: 'density' },
    { label: 'Inversión', value: formatCOP(municipio.inversion), icon: 'money' },
  ]

  const iconFor = (kind: string) => {
    const common = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const }
    switch (kind) {
      case 'people':
        return <svg {...common}><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
      case 'home':
        return <svg {...common}><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
      case 'leaf':
        return <svg {...common}><path d="M12 21c-4.5-4-7.5-7.5-7.5-11.5a7.5 7.5 0 1115 0c0 4-3 7.5-7.5 11.5z"/><path d="M9 10.5c0-1.5 1.2-3 3-3 1 0 1.8.5 2.3 1.2M9.5 13c.5.8 1.4 1.5 2.5 1.5 1.8 0 3-1.5 3-3 0-.5-.1-1-.3-1.4"/></svg>
      case 'map':
        return <svg {...common}><path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>
      case 'alert':
        return <svg {...common}><path d="M12 8v4m0 4h.01M4.93 19h14.14c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.2 16c-.77 1.33.19 3 1.73 3z"/></svg>
      case 'density':
        return <svg {...common}><path d="M4 20h4V10H4v10zm6 0h4V4h-4v16zm6 0h4v-7h-4v7z"/></svg>
      case 'money':
        return <svg {...common}><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
      default:
        return null
    }
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={`Ficha de ${municipio.municipio}`} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal modal-detail">
        <div className="modal-header">
          <div className="modal-header-top">
            <span className="modal-tag">
              <span className="modal-tag-dot" />
              Municipio cafetero
            </span>
            <button className="modal-close" onClick={onClose} aria-label="Cerrar">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
          <h2 className="modal-title">{municipio.municipio}</h2>
          <p className="modal-subtitle">Cauca, Colombia</p>
        </div>

        <div className="modal-body modal-body-detail">
          <div className="modal-detail-layout">
            <div className="modal-detail-data">
              <ul className="modal-grid">
                {rows.map((row) => (
                  <li className="modal-row" key={row.label}>
                    <span className="modal-row-icon">{iconFor(row.icon)}</span>
                    <span className="modal-row-label">{row.label}</span>
                    <span className="modal-row-value">{row.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="modal-detail-map">
              <MunicipioFocusMap municipio={municipio} height={420} />
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <p className="modal-footer-note">Fuente: Base de caficultores del Cauca (mock).</p>
        </div>
      </div>
    </div>
  )
}
