"use client";

import Image from "next/image";
import { Gem, Sparkle } from "lucide-react";
import Barcode from "@/components/Barcode";
import { player } from "@/data/player";
import { stores } from "@/data/stores";
import { useProfile, type Profile } from "@/lib/store";

/** 홈·마이페이지 공통 회원카드 (가로형 ID카드). 닉네임·사진·자주 가는 매장은 마이페이지에서 바꿈 */
export default function PlayerCard({
  className = "",
  preview,
}: {
  className?: string;
  /** 마이페이지에서 입력 중인 값 미리보기 (없으면 저장된 내 정보) */
  preview?: Omit<Profile, "avatar"> & { avatar: string };
}) {
  const saved = useProfile();
  const me = preview ?? saved;
  const myStore = stores.find((s) => s.id === me.storeId);
  return (
    <section
      aria-label="내 회원 카드"
      className={`relative z-10 overflow-hidden rounded-[20px] bg-cream shadow-card ${className}`}
    >
      <div className="flex gap-3.5 px-4 pb-3 pt-4">
        {/* 사진 + 아래 작은 안내문 */}
        <div className="w-[96px] shrink-0">
          <Image
            src={me.avatar}
            alt="내 프로필 사진"
            width={245}
            height={227}
            className="h-[112px] w-[96px] rounded-[10px] object-cover"
          />
          <p className="mt-1.5 text-[7.5px] font-bold uppercase leading-[1.35] tracking-wide text-brand">
            The holder of this card is a player of <i>Goodwill Store</i>
          </p>
        </div>

        {/* 제목 + 정보 */}
        <div className="relative min-w-0 flex-1">
          <h2 className="text-[25px] font-black leading-[0.95] tracking-tight text-brand-deep">PLAYER</h2>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="rounded-[4px] border-[1.5px] border-brand-deep px-1.5 py-[1px] text-[8.5px] font-bold tracking-wide text-brand-deep">
              GOODWILL STORE
            </span>
            <span className="text-[25px] font-black leading-[0.95] tracking-tight text-brand-deep">ID</span>
          </div>
          <div aria-hidden className="mt-2 h-[2px] bg-brand-deep/70" />
          <Sparkle aria-hidden size={16} strokeWidth={0} className="absolute right-0 top-0 fill-amber-300" />
          <Sparkle aria-hidden size={10} strokeWidth={0} className="absolute right-4 top-4 fill-amber-300" />

          <dl className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1.5">
            <div>
              <dt className="text-[9.5px] font-extrabold tracking-wide text-brand-deep">NICKNAME</dt>
              <dd className="text-[17px] font-black leading-tight">{me.nickname}</dd>
            </div>
            <div>
              <dt className="text-[9.5px] font-extrabold tracking-wide text-brand-deep">GRADE</dt>
              <dd className="mt-0.5">
                <span className="inline-flex h-[22px] items-center gap-1 rounded-full bg-brand pl-1.5 pr-2.5 text-[12px] font-extrabold text-white">
                  <Gem size={14} className="fill-[#c8875a] text-[#fbe3cf]" strokeWidth={1.8} />
                  {player.grade}
                </span>
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[9.5px] font-extrabold tracking-wide text-brand-deep">MEMBER NO.</dt>
              <dd className="font-mono text-[13px] font-bold tracking-wide">{player.memberCode}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* 아래 띠: 멤버십 바코드 + 이름 */}
      <div className="flex h-[40px] items-center justify-between gap-3 bg-brand px-4 text-white">
        <Barcode code={player.memberCode} className="h-[24px] w-[128px] text-white" />
        <p className="truncate text-[12px] font-extrabold tracking-wide">
          {me.nickname} | {myStore ? `${myStore.name} 단골` : "GOODWILL PLAYER"}
        </p>
      </div>
    </section>
  );
}
