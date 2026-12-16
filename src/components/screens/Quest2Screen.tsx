"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, PartyPopper, RotateCcw } from "lucide-react";
import { QUEST2_LIMIT_MS, quest2Slots } from "@/data/quests";
import { update, useAppState } from "@/lib/store";
import { PageHeader, QuestRibbon, StatusPill, card, screen } from "@/components/ui";

export default function Quest2Screen() {
  const s = useAppState();
  const { done, startedAt, found } = s.quests.q2;
  const [now, setNow] = useState<number | null>(null);

  // 진행 중일 때만 1초마다 남은 시간 갱신
  useEffect(() => {
    if (!startedAt || done) return;
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [startedAt, done]);

  const remaining = startedAt && now ? Math.max(0, startedAt + QUEST2_LIMIT_MS - now) : QUEST2_LIMIT_MS;
  const running = !!startedAt && !done && remaining > 0;
  const timeUp = !!startedAt && !done && now !== null && remaining === 0;

  const mm = String(Math.floor(remaining / 60000)).padStart(2, "0");
  const ss = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");
  const progress = remaining / QUEST2_LIMIT_MS;

  function setQ2(patch: Partial<typeof s.quests.q2>) {
    update((st) => ({ ...st, quests: { ...st.quests, q2: { ...st.quests.q2, ...patch } } }));
  }

  function start() {
    setNow(Date.now());
    setQ2({ startedAt: Date.now(), found: [] });
  }

  function toggle(id: string) {
    if (!running) return;
    const next = found.includes(id) ? found.filter((x) => x !== id) : [...found, id];
    setQ2({ found: next, done: next.length === quest2Slots.length });
  }

  return (
    <div className={screen}>
      <PageHeader title="QUEST 02" back={{ href: "/quest", label: "퀘스트" }} />

      <section className={`${card} overflow-hidden pb-5`}>
        <div className="flex items-center justify-between pr-4 pt-4">
          <QuestRibbon>TIME ATTACK</QuestRibbon>
          <StatusPill done={done} />
        </div>
        <div className="flex items-center gap-3 px-5 pt-3">
          <Image src="/assets/timer.png" alt="" width={116} height={124} className="w-[46px] shrink-0" />
          <div>
            <p className="text-[18px] font-extrabold leading-snug">10분 안에 인벤토리를 채워라</p>
            <p className="mt-1 text-[13px] font-medium leading-relaxed text-navy-soft">
              시작을 누르고 10분 안에 아래 3칸에
              <br />
              들어갈 아이템을 매장에서 찾아 담아요!
            </p>
          </div>
        </div>

        {/* 타이머 */}
        <div className="mt-5 flex flex-col items-center">
          <div
            className="flex h-[120px] w-[120px] items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(var(--color-brand) ${progress * 360}deg, var(--color-line) 0deg)`,
            }}
          >
            <div className="flex h-[100px] w-[100px] items-center justify-center rounded-full bg-cream">
              <span className="text-[30px] font-black tabular-nums" aria-live="off">
                {mm}:{ss}
              </span>
            </div>
          </div>

          {!startedAt && !done && (
            <button
              type="button"
              onClick={start}
              className="mt-4 rounded-full bg-brand px-8 py-3 text-[15px] font-bold text-white shadow-[0_2px_0_rgb(23_25_85/0.2)] active:scale-95"
            >
              퀘스트 시작
            </button>
          )}
          {timeUp && (
            <div className="mt-4 flex flex-col items-center">
              <p className="text-[14px] font-bold text-red-500">시간 초과! 다시 도전해 볼까요?</p>
              <button
                type="button"
                onClick={start}
                className="mt-2 flex items-center gap-1.5 rounded-full bg-brand px-6 py-2.5 text-[14px] font-bold text-white active:scale-95"
              >
                <RotateCcw size={16} strokeWidth={2.6} />
                다시 도전
              </button>
            </div>
          )}
          {running && <p className="mt-3 text-[13px] font-semibold text-navy-soft">찾은 아이템 칸을 눌러 담아요</p>}
        </div>
      </section>

      {/* 인벤토리 3칸 */}
      <section aria-label="인벤토리" className={`${card} mt-3 px-4 py-4`}>
        <p className="px-1 text-[15px] font-extrabold">
          인벤토리 <span className="text-brand">{found.length}</span> / {quest2Slots.length}
        </p>
        <ul className="mt-3 grid grid-cols-3 gap-2.5">
          {quest2Slots.map((slot) => {
            const got = found.includes(slot.id) || done;
            return (
              <li key={slot.id}>
                <button
                  type="button"
                  onClick={() => toggle(slot.id)}
                  disabled={!running}
                  aria-pressed={got}
                  className={`flex aspect-square w-full flex-col items-center justify-center rounded-[14px] border-2 px-1 text-center transition active:scale-95 ${
                    got ? "border-brand bg-brand-tint" : "border-dashed border-[#c3cff8] bg-white"
                  } disabled:active:scale-100`}
                >
                  {got ? (
                    <Check size={26} strokeWidth={3} className="text-brand" />
                  ) : (
                    <span className="text-[22px] text-navy/25">?</span>
                  )}
                  <span className="mt-1 text-[13px] font-extrabold">{slot.label}</span>
                  <span className="text-[10px] font-medium leading-tight text-navy-soft">{slot.hint}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {done && (
          <div className="mt-4 flex flex-col items-center text-center">
            <PartyPopper size={32} className="text-brand" />
            <p className="mt-1 text-[18px] font-black">퀘스트 완료!</p>
            <Link
              href="/quest"
              className="mt-3 rounded-full bg-brand px-5 py-2.5 text-[14px] font-bold text-white active:scale-95"
            >
              퀘스트 목록으로
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
