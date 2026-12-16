"use client";

// 지도는 브라우저에서만 그릴 수 있어서 MapScreen에서 ssr:false로 불러옴
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useMemo } from "react";
import { CircleMarker, MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import type { Store } from "@/data/stores";

const KOREA_CENTER: [number, number] = [36.2, 127.8];

function pinIcon(selected: boolean) {
  return L.divIcon({
    className: "",
    html: `<span class="gw-pin${selected ? " gw-pin--on" : ""}"><b>g</b></span>`,
    iconSize: selected ? [38, 46] : [30, 37],
    iconAnchor: selected ? [19, 46] : [15, 37],
  });
}

export type LatLng = { lat: number; lng: number };

export default function StoreMap({
  stores,
  selectedId,
  onSelect,
  myPos,
}: {
  stores: Store[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  myPos: LatLng | null;
}) {
  const icons = useMemo(() => ({ off: pinIcon(false), on: pinIcon(true) }), []);

  return (
    <MapContainer
      center={KOREA_CENTER}
      zoom={6}
      zoomControl={false}
      scrollWheelZoom
      className="h-full w-full"
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        maxZoom={19}
      />
      {stores.map((s) => (
        <Marker
          key={s.id}
          position={[s.lat, s.lng]}
          icon={s.id === selectedId ? icons.on : icons.off}
          zIndexOffset={s.id === selectedId ? 1000 : 0}
          title={s.name}
          eventHandlers={{ click: () => onSelect(s.id) }}
        />
      ))}
      {myPos && (
        <CircleMarker
          center={[myPos.lat, myPos.lng]}
          radius={8}
          pathOptions={{ color: "#fff", weight: 3, fillColor: "#2f7bff", fillOpacity: 1 }}
        />
      )}
      <Camera stores={stores} selectedId={selectedId} myPos={myPos} />
    </MapContainer>
  );
}

/** 지역을 바꾸면 그 지역 매장이 다 보이게, 매장을 고르면 그 매장으로, 내 위치를 찾으면 내 주변으로 이동 */
function Camera({ stores, selectedId, myPos }: { stores: Store[]; selectedId: string | null; myPos: LatLng | null }) {
  const map = useMap();
  const selected = stores.find((s) => s.id === selectedId);

  useEffect(() => {
    if (stores.length === 0) return;
    const bounds = L.latLngBounds(stores.map((s) => [s.lat, s.lng]));
    map.fitBounds(bounds, { padding: [28, 28], maxZoom: 13 });
  }, [map, stores]);

  useEffect(() => {
    if (myPos) map.flyTo([myPos.lat, myPos.lng], 12, { duration: 0.8 });
  }, [map, myPos]);

  useEffect(() => {
    if (selected) map.flyTo([selected.lat, selected.lng], Math.max(map.getZoom(), 14), { duration: 0.6 });
  }, [map, selected]);

  return null;
}
