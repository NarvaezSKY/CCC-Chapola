import { useEffect } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MapContainer, TileLayer, Marker, Tooltip, ZoomControl, useMap } from 'react-leaflet'
import { divIcon, type LatLngExpression } from 'leaflet'
import { PiCoffeeBeanFill } from 'react-icons/pi'
import type { Municipio } from '../data/municipios'

function Focus({ lat, lng, zoom }: { lat: number; lng: number; zoom: number }) {
  const map = useMap()
  useEffect(() => {
    map.invalidateSize()
    map.setView([lat, lng], zoom, { animate: true })
    const t = setTimeout(() => map.invalidateSize(), 120)
    return () => clearTimeout(t)
  }, [map, lat, lng, zoom])
  return null
}

type Props = {
  municipio: Municipio
  height?: number
}

const COFFEE_DARK = '#4A2D1C'

function beanIcon(size: number) {
  const html = renderToStaticMarkup(
    <PiCoffeeBeanFill
      style={{
        color: COFFEE_DARK,
        width: '100%',
        height: '100%',
        filter: 'drop-shadow(0 2px 4px rgba(31,31,31,0.35))',
      }}
    />,
  )
  return divIcon({
    html,
    className: 'coffee-bean-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    tooltipAnchor: [0, -(size / 2) + 2],
  })
}

export default function MunicipioFocusMap({ municipio, height = 360 }: Props) {
  const center: LatLngExpression = [municipio.lat, municipio.lng]
  const icon = beanIcon(44)
  const zoom = 13
  return (
    <div className="focus-map">
      <div className="focus-map-head">
        <span className="focus-map-kicker">Ubicación</span>
        <p className="focus-map-title">Mapa del municipio</p>
      </div>
      <div className="focus-map-canvas" style={{ height }}>
        <MapContainer
          center={center}
          zoom={zoom}
          scrollWheelZoom={false}
          zoomControl={false}
          className="leaflet-container-custom focus-leaflet"
          style={{ height }}
        >
          <Focus lat={municipio.lat} lng={municipio.lng} zoom={zoom} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ZoomControl position="bottomright" />
          <Marker position={center} icon={icon}>
            <Tooltip direction="bottom" offset={[0, 2]} opacity={1} permanent className="municipio-label">
              <span className="municipio-label-text">{municipio.municipio}</span>
            </Tooltip>
          </Marker>
        </MapContainer>
      </div>
      <p className="focus-map-note">Vista centrada en {municipio.municipio}.</p>
    </div>
  )
}
