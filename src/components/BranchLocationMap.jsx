import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

function BranchLocationMap({ branch }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <MapContainer center={branch.coordinates} zoom={13} scrollWheelZoom={false} className="h-[360px] w-full rounded-xl">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={branch.coordinates}>
          <Popup>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-gray-900">{branch.name}</p>
              <p className="text-xs text-gray-600">{branch.address}</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}

export default BranchLocationMap
