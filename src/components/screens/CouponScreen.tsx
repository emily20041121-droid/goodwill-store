"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { ATTENDANCE_GOAL, passCoupons } from "@/data/coupons";
import { todayKey } from "@/lib/date";
import { useToday } from "@/lib/useClock";
import { issueCoupon, update, useAppState } from "@/lib/store";
import { TicketRow } from "@/components/Ticket";
import IssuedCoupons from "@/components/IssuedCoupons";
import { PageHeader, Segmented, card, screen, useToast } from "@/components/ui";

const TABS = ["파밍패스", "발급된 쿠폰"] as const;
type Tab = (typeof TABS)[number];

export default function CouponScreen() {
  const s = useAppState();
  // 홈의 "내 쿠폰함"에서 들어오면 (/coupon?tab=issued) 발급된 쿠폰 탭부터 보여줌
  const params = useSearchParams();
  const [tab, setTab] = useState<Tab>(params.get("tab") === "issued" ? "발급된 쿠폰" : "파밍패스");
  const [toast, showToast] = useToast();

  const { count, lastDate } = s.attendance;
  const today = useToday();
  const checkedToday = today !== null && lastDate === today;
  const canCheck = today !== null && !checkedToday && count < ATTENDANCE_GOAL;

  function checkIn() {
    if (!canCheck) return;
    update((st) => ({ ...st, attendance: { count: st.attendance.count + 1, lastDate: todayKey() } }));
    const next = count + 1;
    const unlocked = passCoupons.find((c) => c.need === next);
    showToast(unlocked ? `출석 완료! ${unlocked.label} 쿠폰이 열렸어요 🎉` : `출석 완료! ${next}회째예요`);
  }

  function issue(id: string, label: string) {
    if (s.issuedCoupons.includes(id)) return;
    issueCoupon(id);
    showToast(`${label} 쿠폰이 발급됐어요! '발급된 쿠폰'에서 확인하세요`);
  }

  return (
    <div className={screen}>
      <PageHeader title="할인쿠폰" />

      <Segmented label="쿠폰 종류" options={TABS} value={tab} onChange={setTab} />

      {tab === "파밍패스" ? (
        <>
          {/* 출석 현황판: 진한 파랑 배경 + 흰 요소 (아래 쿠폰 목록과 반대 색) */}
          <section
            aria-label="출석 현황"
            className="mt-3 rounded-[22px] bg-[#4f6fd3] px-5 pb-5 pt-5 text-white shadow-card"
          >
            <div className="flex items-center gap-4">
              <Image
                src="/assets/calendar-check.png"
                alt=""
                width={120}
                height={116}
                className="w-[54px] drop-shadow-[0_3px_4px_rgb(23_25_85/0.25)]"
              />
              <p className="text-[18px] font-extrabold leading-snug">
                출석 체크하고
                <br />
                할인 쿠폰을 받아보세요!
              </p>
            </div>

            <div aria-hidden className="mt-4 border-t border-white/25" />

            <div className="mt-3 flex items-center justify-between text-[13px] font-semibold">
              <span>오늘의 출석</span>
              <span>
                <b className="text-[18px] font-black">{count}</b> / {ATTENDANCE_GOAL}회
              </span>
            </div>

            <ol className="mt-3 grid grid-cols-10 gap-1.5">
              {Array.from({ length: ATTENDANCE_GOAL }, (_, i) => {
                const done = i < count;
                const isNext = i === count && canCheck;
                return (
                  <li key={i}>
                    {isNext ? (
                      <button
                        type="button"
                        onClick={checkIn}
                        aria-label="오늘 출석하기"
                        className="flex aspect-square w-full animate-pulse items-center justify-center rounded-full border-2 border-dashed border-white bg-white/25 text-white"
                      >
                        <Plus size={14} strokeWidth={3} />
                      </button>
                    ) : (
                      <span
                        aria-label={done ? `${i + 1}회 출석` : `${i + 1}회 미출석`}
                        className={`flex aspect-square w-full items-center justify-center rounded-full ${
                          done ? "bg-white text-[#4f6fd3]" : "bg-white"
                        }`}
                      >
                        {done && <Check size={14} strokeWidth={3.4} />}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>

            <p className="mt-3 text-center text-[12px] font-medium text-white/85">
              {count >= ATTENDANCE_GOAL
                ? "10회 출석을 모두 채웠어요! 👑"
                : checkedToday
                  ? "오늘 출석 완료! 내일 또 만나요"
                  : "+ 동그라미를 눌러 오늘 출석하세요"}
            </p>
          </section>

          {/* 출석 횟수별 쿠폰 */}
          <section aria-label="출석 쿠폰" className={`${card} mt-3 space-y-3 p-4`}>
            {passCoupons.map((c) => {
              const issued = s.issuedCoupons.includes(c.id);
              const locked = count < c.need;
              return (
                <TicketRow
                  key={c.id}
                  tag={`${c.need}회 출석 시`}
                  label={c.label}
                  state={issued ? "issued" : locked ? "locked" : "ready"}
                  lockedText={`${c.need - count}회 더`}
                  onIssue={() => issue(c.id, c.label)}
                />
              );
            })}
          </section>
        </>
      ) : (
        <IssuedCoupons />
      )}

      {toast}
    </div>
  );
}
