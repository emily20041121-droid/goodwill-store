"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown, MapPin, PartyPopper } from "lucide-react";
import { QUEST1_CODE, quest1Hints } from "@/data/quests";
import { update, useAppState } from "@/lib/store";
import { PageHeader, QuestRibbon, StatusPill, card, screen } from "@/components/ui";

export default function Quest1Screen() {
  const s = useAppState();
  const done = s.quests.q1.done;
  const [open, setOpen] = useState<number | null>(0);
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  // 한 칸에 한 숫자. 빠르게 치거나 "1004"를 붙여넣으면 다음 칸으로 이어서 채움
  function setDigit(i: number, raw: string) {
    const typed = raw.replace(/\D/g, "");
    setError(false);
    if (typed.length <= 1) {
      setDigits((d) => d.map((x, j) => (j === i ? typed : x)));
      if (typed && i < 3) inputs.current[i + 1]?.focus();
      return;
    }
    const old = digits[i];
    const start = old && typed.startsWith(old) ? i + 1 : i;
    const chars = start === i ? typed : typed.slice(old.length);
    const next = [...digits];
    let k = start;
    for (const c of chars) {
      if (k > 3) break;
      next[k++] = c;
    }
    setDigits(next);
    inputs.current[Math.min(k, 3)]?.focus();
  }

  function onKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[i] && i > 0) inputs.current[i - 1]?.focus();
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (digits.join("") === QUEST1_CODE) {
      update((st) => ({ ...st, quests: { ...st.quests, q1: { done: true } } }));
    } else {
      setError(true);
    }
  }

  const filled = digits.every((d) => d !== "");

  return (
    <div className={screen}>
      <PageHeader title="QUEST 01" back={{ href: "/quest", label: "퀘스트" }} />

      {/* 소개 */}
      <section className={`${card} overflow-hidden pb-5`}>
        <div className="flex items-center justify-between pr-4 pt-4">
          <QuestRibbon>HINT HUNT</QuestRibbon>
          <StatusPill done={done} />
        </div>
        <div className="flex items-center gap-3 px-5 pt-3">
          <Image src="/assets/key.png" alt="" width={108} height={124} className="w-[46px] shrink-0" />
          <div>
            <p className="text-[18px] font-extrabold leading-snug">숨겨진 4자리 코드를 찾아라</p>
            <p className="mt-1 text-[13px] font-medium leading-relaxed text-navy-soft">
              매장 곳곳에 숨겨진 <b className="text-navy">힌트 카드 4장</b>을 찾아보세요.
              <br />
              카드에 적힌 숫자를 순서대로 넣으면 완료!
            </p>
          </div>
        </div>
      </section>

      {/* 힌트 목록 (누르면 펼쳐짐) */}
      <section aria-label="힌트" className={`${card} mt-3 divide-y divide-line px-4`}>
        {quest1Hints.map((h, i) => {
          const isOpen = open === i;
          return (
            <div key={h.place} className="py-3">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center gap-3 text-left"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-[13px] font-black text-white">
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold text-brand">HINT {i + 1}</span>
                  <span className="flex items-center gap-1 text-[15px] font-extrabold">
                    <MapPin size={14} strokeWidth={2.6} className="shrink-0 text-brand-deep" />
                    {h.place}
                  </span>
                </span>
                <ChevronDown
                  size={20}
                  strokeWidth={2.6}
                  className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isOpen && (
                <p className="ml-11 mt-2 rounded-xl bg-brand-tint/60 px-3 py-2.5 text-[13px] font-medium leading-relaxed">
                  {h.clue}
                </p>
              )}
            </div>
          );
        })}
      </section>

      {/* 코드 입력 */}
      <section aria-label="코드 입력" className={`${card} mt-3 px-5 py-5`}>
        {done ? (
          <div className="flex flex-col items-center text-center">
            <PartyPopper size={36} className="text-brand" />
            <p className="mt-2 text-[20px] font-black">퀘스트 완료!</p>
            <p className="mt-1 text-[13px] font-medium text-navy-soft">코드 {QUEST1_CODE}를 찾았어요. 멋져요 👏</p>
            <Link
              href="/quest"
              className="mt-4 rounded-full bg-brand px-5 py-2.5 text-[14px] font-bold text-white active:scale-95"
            >
              퀘스트 목록으로
            </Link>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col items-center">
            <p className="text-[15px] font-extrabold">찾은 숫자를 입력하세요</p>
            <div className={`mt-3 flex gap-3 ${error ? "animate-[shake_0.35s]" : ""}`}>
              {digits.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => {
                    inputs.current[i] = el;
                  }}
                  value={d}
                  onChange={(e) => setDigit(i, e.target.value)}
                  onKeyDown={(e) => onKeyDown(i, e)}
                  onFocus={(e) => e.target.select()}
                  inputMode="numeric"
                  aria-label={`${i + 1}번째 숫자`}
                  className={`h-[54px] w-[50px] rounded-[12px] border-2 bg-white text-center text-[24px] font-black outline-none focus:border-brand ${
                    error ? "border-red-400" : "border-[#c3cff8]"
                  }`}
                />
              ))}
            </div>
            <p className={`mt-2 h-4 text-[12px] font-semibold ${error ? "text-red-500" : "text-transparent"}`}>
              코드가 맞지 않아요. 힌트를 다시 확인해 보세요!
            </p>
            <button
              type="submit"
              disabled={!filled}
              className="mt-2 w-full rounded-full bg-brand py-3 text-[15px] font-bold text-white shadow-[0_2px_0_rgb(23_25_85/0.2)] transition active:scale-[0.98] disabled:bg-line disabled:text-navy/40 disabled:shadow-none"
            >
              코드 확인
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
