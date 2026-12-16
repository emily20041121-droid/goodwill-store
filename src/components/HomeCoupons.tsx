"use client";

import Link from "next/link";
import { ChevronRight, TicketPercent } from "lucide-react";
import { generalCoupons } from "@/data/coupons";
import { issueCoupon, useAppState } from "@/lib/store";
import { TicketRow } from "@/components/Ticket";
import { card, useToast } from "@/components/ui";

/** 홈 이벤트 배너 밑: 바로 받을 수 있는 쿠폰 목록 */
export default function HomeCoupons() {
  const s = useAppState();
  const [toast, showToast] = useToast();
  const questsDone = s.quests.q1.done && s.quests.q2.done;
  const readyCount = generalCoupons.filter(
    (c) => !s.issuedCoupons.includes(c.id) && !(c.requiresQuests && !questsDone),
  ).length;

  function download(id: string, label: string) {
    issueCoupon(id);
    showToast(`${label} 쿠폰을 받았어요! 쿠폰함에서 QR로 사용하세요`);
  }

  return (
    <section aria-labelledby="home-coupons" className={`${card} relative z-10 mt-3 p-4`}>
      <div className="mb-3 flex items-center gap-2 px-1">
        <TicketPercent size={20} className="text-brand" />
        <h2 id="home-coupons" className="text-[17px] font-black">
          발급 가능한 쿠폰
        </h2>
        {readyCount > 0 && (
          <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white">{readyCount}</span>
        )}
        <Link
          href="/coupon?tab=issued"
          className="ml-auto flex items-center text-[12px] font-bold text-navy-soft active:text-brand"
        >
          내 쿠폰함
          <ChevronRight size={15} strokeWidth={2.6} />
        </Link>
      </div>

      <div className="space-y-2.5">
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
              actionLabel="다운로드"
              onIssue={() => download(c.id, c.label)}
            />
          );
        })}
      </div>

      {toast}
    </section>
  );
}
