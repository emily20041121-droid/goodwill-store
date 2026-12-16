"use client";

// 지도는 브라우저에서만 그릴 수 있어서 MapScreen에서 ssr:false로 불러옴.
// Next.js는 다른 탭으로 갔다가 돌아올 때 이 화면을 숨겼다가 다시 살려서 쓰는데,
// 그때마다 지도를 깨끗하게 새로 만들도록 Leaflet을 직접 다룸 (react-leaflet은 이 경우 에러남).
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef, useState } from "react";
import type { Store } from "@/data/stores";

export type LatLng = { lat: number; lng: number };

const KOREA_CENTER: L.LatLngTuple = [36.2, 127.8];

function pinIcon(selected: boolean) {
  return L.divIcon({
    className: "",
    html: `<span class="gw-pin${selected ? " gw-pin--on" : ""}"><b>g</b></span>`,
    iconSize: selected ? [38, 46] : [30, 37],
    iconAnchor: selected ? [19, 46] : [15, 37],
  });
}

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
  const boxRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<L.Map | null>(null);
  const onSelectRef = useRef(onSelect);
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  // 1) 지도 만들기 / 화면을 벗어나면 지우기
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const m = L.map(box, { center: KOREA_CENTER, zoom: 6, zoomControl: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(m);
    setMap(m);
    // 숨겨졌다 다시 보일 때 크기가 0으로 잡히는 걸 바로잡음
    const resize = new ResizeObserver(() => m.invalidateSize());
    resize.observe(box);
    return () => {
      resize.disconnect();
      m.remove();
      setMap(null);
    };
  }, []);

  // 2) 매장 핀
  useEffect(() => {
    if (!map) return;
    const layer = L.layerGroup(
      stores.map((s) => {
        const on = s.id === selectedId;
        return L.marker([s.lat, s.lng], { icon: pinIcon(on), title: s.name, zIndexOffset: on ? 1000 : 0 }).on(
          "click",
          () => onSelectRef.current(s.id),
        );
      }),
    ).addTo(map);
    return () => {
      layer.remove();
    };
  }, [map, stores, selectedId]);

  // 3) 지역을 바꾸면 그 지역 매장이 다 보이게
  useEffect(() => {
    if (!map || stores.length === 0) return;
    map.fitBounds(L.latLngBounds(stores.map((s) => [s.lat, s.lng] as L.LatLngTuple)), {
      padding: [28, 28],
      maxZoom: 13,
    });
  }, [map, stores]);

  // 4) 내 위치 파란 점 + 이동
  useEffect(() => {
    if (!map || !myPos) return;
    const dot = L.circleMarker([myPos.lat, myPos.lng], {
      radius: 8,
      color: "#fff",
      weight: 3,
      fillColor: "#2f7bff",
      fillOpacity: 1,
    }).addTo(map);
    map.flyTo([myPos.lat, myPos.lng], 12, { duration: 0.8 });
    return () => {
      dot.remove();
    };
  }, [map, myPos]);

  // 5) 매장을 고르면 그 매장으로 확대
  const selected = stores.find((s) => s.id === selectedId);
  useEffect(() => {
    if (!map || !selected) return;
    map.flyTo([selected.lat, selected.lng], Math.max(map.getZoom(), 14), { duration: 0.6 });
  }, [map, selected]);

  return <div ref={boxRef} className="h-full w-full" />;
}
