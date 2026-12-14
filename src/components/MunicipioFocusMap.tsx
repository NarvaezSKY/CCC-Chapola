import { useEffect } from 'react'
import { MapContainer, TileLayer, CircleMarker, Tooltip, ZoomControl, useMap } from 'react-leaflet'
import type { LatLngExpression } from 'leaflet'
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

export default function MunicipioFocusMap({ municipio, height = 360 }: Props) {
  const center: LatLngExpression = [municipio.lat, municipio.lng]
  return (
    <div className="focus-map">
      <div className="focus-map-head">
        <span className="focus-map-kicker">Ubicación</span>
        <p className="focus-map-title">Mapa del municipio</p>
      </div>
      <div className="focus-map-canvas" style={{ height }}>
        <MapContainer
          center={center}
          zoom={11}
          scrollWheelZoom={false}
          zoomControl={false}
          className="leaflet-container-custom focus-leaflet"
          style={{ height }}
        >
          <Focus lat={municipio.lat} lng={municipio.lng} zoom={11} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ZoomControl position="bottomright" />
          <CircleMarker
            center={center}
            radius={18}
            pathOptions={{ color: '#7E0117', weight: 2, fillColor: '#7E0117', fillOpacity: 0.85 }}
          >
            <Tooltip direction="bottom" offset={[0, 18]} opacity={1} permanent className="municipio-label">
              <span className="municipio-label-text">{municipio.municipio}</span>
            </Tooltip>
          </CircleMarker>
        </MapContainer>
      </div>
      <p className="focus-map-note">Vista centrada en {municipio.municipio}.</p>
    </div>
  )
}
