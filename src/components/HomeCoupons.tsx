"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, TicketPercent } from "lucide-react";
import { generalCoupons } from "@/data/coupons";
import { issueCoupon, useAppState } from "@/lib/store";
import { TicketRow } from "@/components/Ticket";
import { useToast } from "@/components/ui";

// 쿠폰 덱 설정
const CARD_H = 104;
const PEEK = 18; // 다음 쿠폰이 밑으로 삐져나오는 만큼
const MAX_DEPTH = 2; // 밑에 보이는 장수
const SWIPE = 120; // 손가락이 이만큼 움직이면 쿠폰도 딱 한 장만큼 움직임 (px)

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/**
 * 홈 이벤트 배너 밑: 바로 받을 수 있는 쿠폰 덱.
 * 페이지는 그대로 두고, 덱을 위로 끌면 맨 앞 쿠폰이 손가락을 따라 위로 밀려나고
 * 밑에 깔려 있던 다음 쿠폰이 떠오르면서 커짐. 아래로 끌면 이전 쿠폰이 돌아옴. 놓으면 가까운 장에 멈춤.
 */
export default function HomeCoupons() {
  const s = useAppState();
  const [toast, showToast] = useToast();
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0); // 끄는 중인 정도 (+면 다음 장 쪽)
  const count = generalCoupons.length;
  const questsDone = s.quests.q1.done && s.quests.q2.done;
  const readyCount = generalCoupons.filter(
    (c) => !s.issuedCoupons.includes(c.id) && !(c.requiresQuests && !questsDone),
  ).length;

  function download(id: string, label: string) {
    issueCoupon(id);
    showToast(`${label} 쿠폰을 받았어요! 쿠폰함에서 QR로 사용하세요`);
  }

  // 끄는 중엔 손가락을 따라가고, 끝에서는 고무줄처럼 덜 따라감
  const pos = index + drag;
  const shown = pos < 0 ? pos / 3 : pos > count - 1 ? count - 1 + (pos - (count - 1)) / 3 : pos;

  // 누르는 순간부터 창 전체에서 손가락/마우스를 따라감 (빠르게 휙 밀어서 덱 밖으로 나가도 놓치지 않게)
  function onPointerDown(e: React.PointerEvent) {
    const g = { y: e.clientY, on: false };
    const move = (ev: PointerEvent) => {
      const dy = g.y - ev.clientY;
      if (!g.on && Math.abs(dy) > 8) g.on = true; // 이때부터 드래그 (그 전엔 버튼 클릭으로 둠)
      if (g.on) setDrag(dy / SWIPE);
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      const dy = g.y - ev.clientY;
      if (!g.on && Math.abs(dy) <= 8) return; // 그냥 탭 (버튼 클릭)
      // 놓은 자리에서 가장 가까운 쿠폰에 멈춤 (튕겨서 넘기지 않음)
      setIndex((i) => Math.min(count - 1, Math.max(0, Math.round(i + dy / SWIPE))));
      setDrag(0);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  return (
    <section aria-labelledby="home-coupons" className="relative z-10 mt-6">
      <div className="mb-2 flex items-center gap-2 px-1 text-white">
        <TicketPercent size={22} className="drop-shadow-[0_2px_3px_rgb(52_70_156/0.5)]" />
        <h2 id="home-coupons" className="title-home text-[20px] font-bold">
          발급 가능한 쿠폰
        </h2>
        {readyCount > 0 && (
          <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white">{readyCount}</span>
        )}
        <Link
          href="/coupon?tab=issued"
          className="ml-auto flex items-center rounded-full bg-white/25 py-1 pl-3 pr-2 text-[12px] font-bold text-white backdrop-blur-sm active:bg-white/40"
        >
          내 쿠폰함
          <ChevronRight size={15} strokeWidth={2.6} />
        </Link>
      </div>

      <div
        role="group"
        aria-roledescription="쿠폰 넘기기"
        aria-label={`쿠폰 ${index + 1} / ${count}. 위로 끌면 다음 쿠폰`}
        className="relative touch-none select-none [clip-path:inset(0_-24px_-40px_-24px)]"
        style={{ height: CARD_H + MAX_DEPTH * PEEK + 12 }}
        onPointerDown={onPointerDown}
      >
        {generalCoupons.map((c, i) => {
          const issued = s.issuedCoupons.includes(c.id);
          const locked = c.requiresQuests && !questsDone;
          const d = i - shown; // 0 = 맨 앞, +면 밑에 깔린 장, -면 넘어간 장
          let style: React.CSSProperties;
          if (d < 0) {
            // 위로 밀려나는 장: 손가락 따라 올라가다 덱 위 경계선에서 잘려 사라짐 (제목은 안 가림)
            const p = clamp(-d);
            style = {
              transform: `translateY(${-p * CARD_H * 0.9}px)`,
              opacity: 1 - clamp((p - 0.75) / 0.25),
            };
          } else {
            // 밑에 깔린 장: 아래로 삐져나와 보이고, 앞으로 올수록 떠오르며 커짐
            const k = Math.min(d, MAX_DEPTH + 1);
            style = {
              transform: `translateY(${k * PEEK}px) scale(${1 - k * 0.06})`,
              opacity: d > MAX_DEPTH + 0.5 ? 0 : 1,
              filter: `brightness(${1 - k * 0.05})`,
              ["--ink" as string]: String(1 - clamp(d / 0.7)),
            };
          }
          const front = Math.round(shown) === i;
          return (
            <div
              key={c.id}
              data-deck
              aria-hidden={!front}
              className={`absolute inset-x-0 top-0 will-change-transform ${
                drag === 0
                  ? "transition-[transform,opacity,filter] duration-300 ease-out"
                  : ""
              } ${front ? "" : "pointer-events-none"}`}
              style={{ ...style, zIndex: count - i }}
            >
              <div className="ticket-shadow">
                <TicketRow
                  tag={c.tag}
                  label={c.label}
                  desc={c.desc}
                  state={issued ? "issued" : locked ? "locked" : "ready"}
                  lockedText="퀘스트 필요"
                  actionLabel="다운로드"
                  floating
                  onIssue={() => download(c.id, c.label)}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* 몇 번째 쿠폰인지 + 눌러서 바로 이동 */}
      <div className="mt-1 flex items-center justify-center gap-1.5">
        {generalCoupons.map((c, i) => (
          <button
            key={c.id}
            type="button"
            aria-label={`${i + 1}번째 쿠폰 보기`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-5 bg-white" : "w-2 bg-white/45"}`}
          />
        ))}
        <span className="ml-2 text-[11px] font-bold text-white/85">위아래로 끌어서 보기</span>
      </div>

      {toast}
    </section>
  );
}
