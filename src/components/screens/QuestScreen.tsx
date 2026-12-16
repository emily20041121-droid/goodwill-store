"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Sparkle } from "lucide-react";
import { QUEST1_CODE } from "@/data/quests";
import { update, useAppState } from "@/lib/store";
import { PageHeader, QuestRibbon, StatusPill, card, screen, useToast } from "@/components/ui";

export default function QuestScreen() {
  const s = useAppState();
  const [toast, showToast] = useToast();
  const { q1, q2 } = s.quests;
  const allDone = q1.done && q2.done;

  function claimReward() {
    update((st) => ({
      ...st,
      rewardClaimed: true,
      issuedCoupons: st.issuedCoupons.includes("quest-reward")
        ? st.issuedCoupons
        : [...st.issuedCoupons, "quest-reward"],
    }));
    showToast("응모권 + 20% 할인권을 받았어요! 🎁");
  }

  return (
    <div className={screen}>
      <PageHeader title="퀘스트" />

      <div className="space-y-4">
        {/* QUEST 01 */}
        <Link href="/quest/1" className={`${card} block overflow-hidden pb-5 active:scale-[0.99]`}>
          <div className="flex items-center justify-between pr-4 pt-4">
            <QuestRibbon>QUEST 01</QuestRibbon>
            <StatusPill done={q1.done} />
          </div>
          <div className="flex items-center gap-3 pl-5 pr-3 pt-3">
            <Image src="/assets/key.png" alt="" width={108} height={124} className="w-[46px] shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-[17px] font-extrabold leading-snug">숨겨진 4자리 코드를 찾아라</p>
              <p className="mt-1 text-[13px] font-medium leading-snug text-navy-soft">
                매장 곳곳에 숨겨진 힌트를 통해
                <br />
                4자리 코드를 완성해요!
              </p>
            </div>
            <ChevronRight size={24} strokeWidth={2.6} className="shrink-0" />
          </div>
          <div className="mt-4 flex justify-center gap-3" aria-label={q1.done ? `코드 ${QUEST1_CODE}` : "코드 미완성"}>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`flex h-[46px] w-[46px] items-center justify-center rounded-[10px] border-2 text-[22px] font-black ${
                  q1.done ? "border-brand bg-brand-tint text-brand-deep" : "border-[#c3cff8] bg-white"
                }`}
              >
                {q1.done ? QUEST1_CODE[i] : "*"}
              </span>
            ))}
          </div>
        </Link>

        {/* QUEST 02 */}
        <Link href="/quest/2" className={`${card} block overflow-hidden pb-5 active:scale-[0.99]`}>
          <div className="flex items-center justify-between pr-4 pt-4">
            <QuestRibbon>QUEST 02</QuestRibbon>
            <StatusPill done={q2.done} />
          </div>
          <div className="flex items-center gap-3 pl-5 pr-3 pt-3">
            <Image src="/assets/timer.png" alt="" width={116} height={124} className="w-[46px] shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-[17px] font-extrabold leading-snug">10분 안에 인벤토리를 채워라</p>
              <p className="mt-1 text-[13px] font-medium leading-snug text-navy-soft">
                제한 시간 10분!
                <br />
                굿윌스토어에서 나만의 아이템을 찾아
                <br />
                인벤토리를 채워요!
              </p>
            </div>
            <ChevronRight size={24} strokeWidth={2.6} className="shrink-0" />
          </div>
        </Link>

        {/* 보상 */}
        <section aria-label="퀘스트 보상" className={`${card} relative flex items-center gap-3 px-5 py-4`}>
          <Image src="/assets/gift.png" alt="" width={120} height={116} className="w-[50px] shrink-0" />
          <div className="min-w-0 flex-1">
            {allDone ? (
              <>
                <p className="text-[16px] font-extrabold leading-snug">퀘스트 2개 완료! 🎉</p>
                {s.rewardClaimed ? (
                  <p className="mt-1 text-[13px] font-semibold text-brand">보상을 받았어요. 쿠폰함에서 확인하세요</p>
                ) : (
                  <button
                    type="button"
                    onClick={claimReward}
                    className="mt-2 rounded-full bg-brand px-4 py-2 text-[14px] font-bold text-white shadow-[0_2px_0_rgb(23_25_85/0.2)] active:scale-95"
                  >
                    응모권 + 할인권 받기
                  </button>
                )}
              </>
            ) : (
              <p className="text-[15px] font-bold leading-snug">
                두 가지 퀘스트를 모두 완료하면
                <br />
                <span className="text-[18px] font-black">응모권 + 할인권을 드려요!</span>
              </p>
            )}
          </div>
          <Sparkle aria-hidden size={18} strokeWidth={0} className="absolute right-4 top-3 fill-amber-300" />
          <Sparkle aria-hidden size={11} strokeWidth={0} className="absolute right-9 top-8 fill-amber-300" />
        </section>
      </div>

      {toast}
    </div>
  );
}
