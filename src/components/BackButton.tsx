"use client";

import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import { ChevronLeft } from "lucide-react";

const noop = () => () => {};

/**
 * 왼쪽 위 "뒤로" 버튼: 바로 전 화면으로 돌아감.
 * 링크로 처음 들어와서 돌아갈 화면이 없으면 fallback(기본: 홈)으로 이동.
 */
export default function BackButton({
  fallback = "/",
  hideWithoutHistory = false,
  className = "",
}: {
  fallback?: string;
  hideWithoutHistory?: boolean;
  className?: string;
}) {
  const router = useRouter();
  const hasHistory = useSyncExternalStore(
    noop,
    () => window.history.length > 1,
    () => !hideWithoutHistory,
  );

  if (hideWithoutHistory && !hasHistory) return null;

  return (
    <button
      type="button"
      onClick={() => (window.history.length > 1 ? router.back() : router.push(fallback))}
      aria-label="이전 화면으로"
      className={`flex items-center gap-0.5 rounded-full py-1 pl-1 pr-3 text-[14px] font-bold text-white drop-shadow active:bg-white/20 ${className}`}
    >
      <ChevronLeft size={22} strokeWidth={2.6} />
      뒤로
    </button>
  );
}
