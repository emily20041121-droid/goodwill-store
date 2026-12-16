"use client";

import { Check, Lock } from "lucide-react";

/** 티켓 모양 쿠폰 한 줄 */
export function TicketRow({
  tag,
  label,
  desc,
  state,
  lockedText,
  onIssue,
  actionLabel = "쿠폰 발급",
}: {
  tag: string;
  label: string;
  desc?: string;
  state: "ready" | "locked" | "issued";
  lockedText: string;
  onIssue: () => void;
  actionLabel?: string;
}) {
  return (
    <div className="relative flex h-[62px] items-center overflow-hidden rounded-[12px] border-[1.5px] border-[#c3cff8] bg-white">
      <div className="flex h-full w-[86px] shrink-0 items-center justify-center bg-brand-tint px-2 text-center text-[12px] font-bold leading-tight text-navy-soft">
        {tag}
      </div>
      {/* 절취선 + 양쪽 반원 홈 */}
      <div aria-hidden className="relative h-full border-l-2 border-dashed border-[#c3cff8]">
        <span className="absolute -left-[7px] -top-[7px] h-3 w-3 rounded-full border-[1.5px] border-[#c3cff8] bg-cream" />
        <span className="absolute -bottom-[7px] -left-[7px] h-3 w-3 rounded-full border-[1.5px] border-[#c3cff8] bg-cream" />
      </div>
      <div className="min-w-0 flex-1 px-3">
        <p className={`text-[22px] font-black leading-none tracking-tight ${state === "locked" ? "text-navy/40" : ""}`}>
          {label}
        </p>
        {desc && <p className="mt-1 truncate text-[11px] font-medium text-navy-soft">{desc}</p>}
      </div>
      <div className="pr-3">
        {state === "ready" && (
          <button
            type="button"
            onClick={onIssue}
            className="rounded-full bg-brand px-3.5 py-2 text-[13px] font-bold text-white shadow-[0_2px_0_rgb(23_25_85/0.2)] active:scale-95"
          >
            {actionLabel}
          </button>
        )}
        {state === "issued" && (
          <span className="flex items-center gap-1 rounded-full border-2 border-brand px-3 py-1.5 text-[12px] font-bold text-brand">
            <Check size={14} strokeWidth={3} />
            발급 완료
          </span>
        )}
        {state === "locked" && (
          <span className="flex items-center gap-1 rounded-full bg-line px-3 py-2 text-[12px] font-bold text-navy/50">
            <Lock size={12} strokeWidth={2.6} />
            {lockedText}
          </span>
        )}
      </div>
    </div>
  );
}
