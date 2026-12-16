"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { Clock, LocateFixed, MapPin, Navigation, Phone } from "lucide-react";
import { REGIONS, stores, type Region, type Store } from "@/data/stores";
import type { LatLng } from "@/components/StoreMap";
import { PageHeader, card, screen, useToast } from "@/components/ui";

const StoreMap = dynamic(() => import("@/components/StoreMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-brand-tint" />,
});

type Filter = (typeof REGIONS)[number];

/** 두 좌표 사이 거리(km) */
function distanceKm(a: LatLng, b: LatLng) {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

function formatKm(km: number) {
  return km < 1 ? `${Math.round(km * 1000)}m` : `${km.toFixed(km < 10 ? 1 : 0)}km`;
}

export default function MapScreen() {
  const [region, setRegion] = useState<Filter>("전체");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [myPos, setMyPos] = useState<LatLng | null>(null);
  const [locating, setLocating] = useState(false);
  const [toast, showToast] = useToast();

  const visible = useMemo(() => {
    const list = region === "전체" ? stores : stores.filter((s) => s.region === (region as Region));
    if (!myPos) return list;
    return [...list].sort((a, b) => distanceKm(myPos, a) - distanceKm(myPos, b));
  }, [region, myPos]);

  const selected = stores.find((s) => s.id === selectedId) ?? null;

  function chooseRegion(r: Filter) {
    setRegion(r);
    setSelectedId(null);
  }

  function locate() {
    if (!("geolocation" in navigator)) {
      showToast("이 브라우저는 위치 찾기를 지원하지 않아요");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLocating(false);
        setRegion("전체");
        setSelectedId(null);
        setMyPos({ lat: p.coords.latitude, lng: p.coords.longitude });
        showToast("가까운 매장 순으로 정렬했어요");
      },
      () => {
        setLocating(false);
        showToast("위치 권한을 허용하면 가까운 매장을 찾아드려요");
      },
      { enableHighAccuracy: false, timeout: 10000 },
    );
  }

  return (
    <div className={screen}>
      <PageHeader title="매장 찾기" />

      {/* 지역 필터 */}
      <div className="scrollbar-none -mx-[18px] flex gap-2 overflow-x-auto px-[18px] pb-1" role="tablist" aria-label="지역">
        {REGIONS.map((r) => (
          <button
            key={r}
            type="button"
            role="tab"
            aria-selected={region === r}
            onClick={() => chooseRegion(r)}
            className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-bold shadow-card transition ${
              region === r ? "bg-brand text-white" : "bg-cream text-navy active:bg-brand-tint"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {/* 지도 */}
      <div className={`${card} relative isolate mt-3 h-[300px] overflow-hidden border-4 border-cream`}>
        <StoreMap stores={visible} selectedId={selectedId} onSelect={setSelectedId} myPos={myPos} />
        <button
          type="button"
          onClick={locate}
          disabled={locating}
          className="absolute right-2.5 top-2.5 z-[1000] flex items-center gap-1 rounded-full bg-white px-3 py-2 text-[12px] font-bold text-navy shadow-card active:scale-95 disabled:opacity-60"
        >
          <LocateFixed size={16} className="text-brand" />
          {locating ? "찾는 중…" : "내 주변"}
        </button>
      </div>

      {selected && <StoreCard store={selected} myPos={myPos} highlight />}

      <p className="mt-4 px-1 text-[13px] font-bold text-navy-soft">
        {myPos ? "가까운 순" : "가나다순"} · <span className="text-brand">{visible.length}곳</span>
      </p>

      <ul className="mt-2 space-y-2.5">
        {visible
          .filter((s) => s.id !== selectedId)
          .map((s) => (
            <li key={s.id}>
              <StoreCard store={s} myPos={myPos} onSelect={() => setSelectedId(s.id)} />
            </li>
          ))}
      </ul>

      <p className="mt-4 text-center text-[11px] font-medium text-navy-soft">
        매장 정보 출처: 굿윌스토어 공식 홈페이지 (2026.12 기준)
      </p>

      {toast}
    </div>
  );
}

function StoreCard({
  store: s,
  myPos,
  onSelect,
  highlight = false,
}: {
  store: Store;
  myPos: LatLng | null;
  onSelect?: () => void;
  highlight?: boolean;
}) {
  return (
    <article className={`${card} mt-3 px-4 py-3.5 ${highlight ? "ring-2 ring-brand" : ""}`}>
      <button type="button" onClick={onSelect} disabled={!onSelect} className="block w-full text-left">
        <div className="flex items-center gap-2">
          <MapPin size={18} className="shrink-0 text-brand" />
          <h3 className="text-[17px] font-black">{s.name}</h3>
          <span className="rounded-full bg-brand-tint px-2 py-0.5 text-[11px] font-bold text-brand-deep">{s.region}</span>
          {myPos && (
            <span className="ml-auto text-[13px] font-extrabold text-brand">{formatKm(distanceKm(myPos, s))}</span>
          )}
        </div>
        <p className="mt-1.5 pl-[26px] text-[13px] font-medium leading-snug">{s.address}</p>
        <p className="mt-1 flex items-start gap-1 pl-[26px] text-[12px] font-medium leading-snug text-navy-soft">
          <Clock size={13} className="mt-[2px] shrink-0" />
          {s.hours}
        </p>
      </button>
      <div className="mt-3 flex gap-2 pl-[26px]">
        <a
          href={`tel:${s.phone}`}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-white py-2 text-[13px] font-bold active:bg-brand-tint"
        >
          <Phone size={15} />
          {s.phone}
        </a>
        <a
          href={`https://map.kakao.com/link/to/${encodeURIComponent(`굿윌스토어 ${s.name}`)},${s.lat},${s.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full bg-brand px-4 py-2 text-[13px] font-bold text-white active:bg-brand-deep"
        >
          <Navigation size={15} />
          길찾기
        </a>
      </div>
    </article>
  );
}
