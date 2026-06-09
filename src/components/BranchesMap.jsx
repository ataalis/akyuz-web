import { Link } from 'react-router-dom'
import { useEffect, useMemo } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { branches } from '../data/branches'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

function BranchesMap() {
  const branchBounds = useMemo(() => L.latLngBounds(branches.map((branch) => branch.coordinates)), [])
  const egeCenter = useMemo(() => [39.55, 27.05], [])

  function FitToBranches() {
    const map = useMap()

    useEffect(() => {
      map.fitBounds(branchBounds, {
        paddingTopLeft: [36, 36],
        paddingBottomRight: [36, 64],
        maxZoom: 8,
      })
    }, [map])

    return null
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-brand-elevated p-4 shadow-soft">
      <MapContainer
        center={egeCenter}
        zoom={7}
        scrollWheelZoom={false}
        className="h-[420px] w-full rounded-xl"
      >
        <FitToBranches />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {branches.map((branch) => (
          <Marker key={branch.slug} position={branch.coordinates}>
            <Popup>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-gray-900">{branch.name}</p>
                <p className="text-xs text-gray-600">{branch.address}</p>
                <Link to={`/services/${branch.slug}`} className="text-xs font-semibold text-blue-700">
                  Şube detayını aç
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default BranchesMap
