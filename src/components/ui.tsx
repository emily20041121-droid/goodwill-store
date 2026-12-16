"use client";

import Image from "next/image";
import { Sparkle } from "lucide-react";
import BackButton from "@/components/BackButton";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** 크림색 카드 공통 스타일 */
export const card = "rounded-[22px] bg-cream shadow-card";

/** 화면 공통 여백: 아래쪽은 마을 그림 + 탭바 높이만큼 비워둠 */
export const screen = "px-6 pb-[calc(var(--tabbar-h)+var(--village-h)*0.7)]";

/** 상단 제목 + 오른쪽 떠 있는 섬 그림 */
export function PageHeader({
  title,
  back,
  action,
}: {
  title: string;
  /** 돌아갈 화면이 없을 때 갈 곳 (기본: 홈) */
  back?: string;
  action?: ReactNode;
}) {
  // 위 여백: 폰 상태바(노치) 높이 + 넉넉한 여유
  return (
    <header className="relative -mx-6 h-[calc(152px+env(safe-area-inset-top))]">
      <Image
        src="/assets/island.png"
        alt=""
        width={360}
        height={164}
        priority
        className={`fade-edges pointer-events-none absolute top-[calc(env(safe-area-inset-top)+18px)] w-[184px] ${action ? "right-10" : "right-0"}`}
      />
      <BackButton fallback={back} className="absolute left-3 top-[calc(env(safe-area-inset-top)+22px)]" />
      {/* 홈 상단 "오늘도 굿윌스토어"와 같은 느낌: 흰 글씨 + 아래로 번지는 푸른 그림자 + 반짝이 */}
      <h1 className="title-home absolute bottom-5 left-5 flex items-start gap-1.5 text-[30px] font-bold tracking-[-0.02em] text-white">
        {title}
        <Sparkle aria-hidden size={15} strokeWidth={0} className="mt-0.5 fill-white" />
      </h1>
      {action && <div className="absolute bottom-[17px] right-5">{action}</div>}
    </header>
  );
}

/** 알약 모양 탭 (파밍패스 / 발급 가능한 쿠폰, 전체 / 발견템 …) */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="flex gap-1 rounded-full border-2 border-white/90 bg-cream p-1 shadow-card"
    >
      {options.map((o) => {
        const active = o === value;
        return (
          <button
            key={o}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o)}
            className={`flex-1 rounded-full py-2 text-[14px] font-bold transition ${
              active ? "bg-brand text-white shadow-[0_2px_0_rgb(23_25_85/0.2)]" : "text-navy active:bg-brand-tint"
            }`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

/** 카드 왼쪽 위 남색 리본 "QUEST 01" */
export function QuestRibbon({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex h-[30px] items-center bg-[#34469c] pl-4 pr-6 text-[15px] font-black italic tracking-wide text-white"
      style={{ clipPath: "polygon(0 0, 100% 0, calc(100% - 12px) 50%, 100% 100%, 0 100%)" }}
    >
      {children}
    </span>
  );
}

/** 진행 중 / 완료 표시 */
export function StatusPill({ done }: { done: boolean }) {
  return done ? (
    <span className="rounded-full bg-brand px-3 py-1 text-[12px] font-bold text-white">완료</span>
  ) : (
    <span className="rounded-full border border-brand/30 bg-brand-tint px-3 py-1 text-[12px] font-bold text-brand-deep">
      진행 중
    </span>
  );
}

/** 화면 아래쪽에 잠깐 떴다 사라지는 안내 메시지 */
export function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((text: string) => {
    setMsg(text);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 2200);
  }, []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const node = (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 bottom-[calc(var(--tabbar-h)+24px)] z-30 mx-auto flex max-w-[430px] justify-center px-6 transition-all duration-300 ${
        msg ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      {msg && (
        <span className="rounded-full bg-navy/90 px-5 py-2.5 text-[14px] font-semibold text-white shadow-lg">
          {msg}
        </span>
      )}
    </div>
  );

  return [node, show] as const;
}
