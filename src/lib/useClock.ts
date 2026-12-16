"use client";

// 현재 시각은 브라우저에서만 읽음 (서버에서 미리 그릴 땐 null)
import { useSyncExternalStore } from "react";
import { todayKey } from "@/lib/date";

function subscribeMinute(cb: () => void) {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
}

/** 오늘 날짜 "2026-12-16" (서버 렌더 중엔 null) */
export function useToday() {
  return useSyncExternalStore(subscribeMinute, () => todayKey(), () => null);
}

/** 분 단위로 반올림한 현재 시각 ms (서버 렌더 중엔 null) */
export function useNowMinute() {
  return useSyncExternalStore(
    subscribeMinute,
    () => Math.floor(Date.now() / 60_000) * 60_000,
    () => null,
  );
}
