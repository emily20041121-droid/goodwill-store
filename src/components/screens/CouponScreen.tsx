"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Lock, Plus } from "lucide-react";
import { ATTENDANCE_GOAL, generalCoupons, passCoupons } from "@/data/coupons";
import { todayKey } from "@/lib/date";
import { useToday } from "@/lib/useClock";
import { update, useAppState } from "@/lib/store";
import { PageHeader, Segmented, card, screen, useToast } from "@/components/ui";

const TABS = ["파밍패스", "발급 가능한 쿠폰"] as const;
type Tab = (typeof TABS)[number];

export default function CouponScreen() {
  const s = useAppState();
  const [tab, setTab] = useState<Tab>("파밍패스");
  const [toast, showToast] = useToast();

  const { count, lastDate } = s.attendance;
  const today = useToday();
  const checkedToday = today !== null && lastDate === today;
  const canCheck = today !== null && !checkedToday && count < ATTENDANCE_GOAL;
  const questsDone = s.quests.q1.done && s.quests.q2.done;

  function checkIn() {
    if (!canCheck) return;
    update((st) => ({ ...st, attendance: { count: st.attendance.count + 1, lastDate: todayKey() } }));
    const next = count + 1;
    const unlocked = passCoupons.find((c) => c.need === next);
    showToast(unlocked ? `출석 완료! ${unlocked.label} 쿠폰이 열렸어요 🎉` : `출석 완료! ${next}회째예요`);
  }

  function issue(id: string, label: string) {
    if (s.issuedCoupons.includes(id)) return;
    update((st) => ({ ...st, issuedCoupons: [...st.issuedCoupons, id] }));
    showToast(`${label} 쿠폰이 발급됐어요`);
  }

  return (
    <div className={screen}>
      <PageHeader title="할인쿠폰" />

      <Segmented label="쿠폰 종류" options={TABS} value={tab} onChange={setTab} />

      {tab === "파밍패스" ? (
        <>
          {/* 출석 현황판 */}
          <section aria-label="출석 현황" className={`${card} mt-3 px-5 pb-5 pt-5`}>
            <div className="flex items-center gap-4">
              <Image src="/assets/calendar.png" alt="" width={120} height={116} className="w-[54px]" />
              <p className="text-[18px] font-extrabold leading-snug">
                출석 체크하고
                <br />
                할인 쿠폰을 받아보세요!
              </p>
            </div>

            <div aria-hidden className="mt-4 border-t border-line" />

            <div className="mt-3 flex items-center justify-between text-[13px] font-semibold">
              <span>오늘의 출석</span>
              <span>
                <b className="text-[18px] font-black text-brand">{count}</b> / {ATTENDANCE_GOAL}회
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
                        className="flex aspect-square w-full animate-pulse items-center justify-center rounded-full border-2 border-dashed border-brand bg-brand-tint text-brand"
                      >
                        <Plus size={14} strokeWidth={3} />
                      </button>
                    ) : (
                      <span
                        aria-label={done ? `${i + 1}회 출석` : `${i + 1}회 미출석`}
                        className={`flex aspect-square w-full items-center justify-center rounded-full ${
                          done ? "bg-brand text-white" : "border-2 border-line bg-white"
                        }`}
                      >
                        {done && <Check size={14} strokeWidth={3.4} />}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>

            <p className="mt-3 text-center text-[12px] font-medium text-navy-soft">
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
        <section aria-label="발급 가능한 쿠폰" className={`${card} mt-3 space-y-3 p-4`}>
          {generalCoupons.map((c) => {
            const issued = s.issuedCoupons.includes(c.id);
            const locked = c.requiresQuests && !questsDone;
            return (
              <TicketRow
                key={c.id}
                tag={c.tag}
                label={c.label}
                desc={c.desc}
                state={issued ? "issued" : locked ? "locked" : "ready"}
                lockedText="퀘스트 필요"
                onIssue={() => issue(c.id, c.label)}
              />
            );
          })}
        </section>
      )}

      {toast}
    </div>
  );
}

/** 티켓 모양 쿠폰 한 줄 */
function TicketRow({
  tag,
  label,
  desc,
  state,
  lockedText,
  onIssue,
}: {
  tag: string;
  label: string;
  desc?: string;
  state: "ready" | "locked" | "issued";
  lockedText: string;
  onIssue: () => void;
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
            쿠폰 발급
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
