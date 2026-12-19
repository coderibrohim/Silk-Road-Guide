"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

export type MapMarker = {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  href: string;
};

const pin = L.divIcon({
  className: "",
  html: '<span class="map-pin"></span>',
  iconSize: [28, 28],
  iconAnchor: [14, 28],
  popupAnchor: [0, -26],
});

export default function MapInner({
  markers,
  openLabel,
  zoom = 6,
}: {
  markers: MapMarker[];
  openLabel: string;
  zoom?: number;
}) {
  const single = markers.length === 1;
  const bounds = markers.map((m) => [m.lat, m.lng] as [number, number]);

  return (
    <MapContainer
      {...(single
        ? { center: bounds[0], zoom }
        : { bounds, boundsOptions: { padding: [40, 40] as [number, number] } })}
      scrollWheelZoom={false}
      className="size-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {markers.map((m) => (
        <Marker key={m.slug} position={[m.lat, m.lng]} icon={pin}>
          <Popup>
            <strong>{m.name}</strong>
            <br />
            {!single && (
              <a href={m.href} className="font-semibold text-turq underline">
                {openLabel}
              </a>
            )}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
