import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, Settings, Sparkle } from "lucide-react";
import Barcode from "@/components/Barcode";

// 나중에 로그인 붙이면 여기만 실제 데이터로 바꾸면 됨
const player = {
  nickname: "굿윌러",
  grade: "GOOD PICK",
  memberCode: "GW-2026-000128",
};

export default function Home() {
  return (
    // 화면 높이를 꽉 채우고, 남는 높이는 상단(하늘)이 가져감 → 배너 바로 밑에 마을이 붙음
    <div className="flex min-h-full flex-col px-[18px] pb-[calc(var(--tabbar-h)+var(--village-h)-6px)]">
      <header className="relative -mx-[18px] min-h-[178px] flex-1">
        <button
          type="button"
          aria-label="설정"
          className="absolute right-5 top-3 z-10 p-1 text-white drop-shadow-[0_2px_3px_rgb(40_52_150/0.4)] active:scale-90"
        >
          <Settings size={30} strokeWidth={2.3} />
        </button>

        <Image
          src="/assets/castle-left.png"
          alt=""
          width={232}
          height={352}
          priority
          className="fade-island absolute bottom-0 left-0 w-[80px]"
        />
        <Image
          src="/assets/castle-right.png"
          alt=""
          width={334}
          height={280}
          priority
          className="fade-island absolute bottom-0 right-0 w-[116px]"
        />

        <h1 className="title-soft absolute bottom-[50px] left-[82px] text-[33px] font-black leading-[1.18]">
          오늘도
          <br />
          <span className="ml-[26px]">굿윌스토어</span>
        </h1>
        <Sparkle
          aria-hidden
          size={26}
          strokeWidth={0}
          className="absolute bottom-[100px] left-[203px] fill-white drop-shadow-[0_2px_4px_rgb(40_52_150/0.4)]"
        />
      </header>

      {/* PLAYER ID 카드 */}
      <section
        aria-label="내 회원 카드"
        className="relative rounded-[24px] bg-cream px-[30px] pb-5 pt-5 shadow-card"
      >
        <CornerHatch className="right-4 top-4" />
        <CornerHatch className="bottom-4 left-4" />
        <CornerHatch className="bottom-4 right-4 -scale-x-100" />

        <h2 className="-ml-3 flex items-center gap-2 text-[20px] font-black tracking-tight">
          <span aria-hidden className="h-[15px] w-[9px] -skew-x-[20deg] rounded-[2px] bg-brand-tint" />
          PLAYER ID
        </h2>

        <div className="mt-4 flex items-center">
          <Image
            src="/assets/avatar.png"
            alt="내 프로필 사진"
            width={312}
            height={304}
            className="h-[108px] w-[112px] rounded-[16px] object-cover"
          />
          <div aria-hidden className="mx-4 h-[104px] w-px bg-line" />
          <dl className="relative flex-1">
            <dt className="text-[12px] font-medium text-navy-soft">닉네임</dt>
            <dd className="mt-0.5 text-[24px] font-black leading-tight">{player.nickname}</dd>
            <dt className="mt-3 text-[12px] font-medium text-navy-soft">등급</dt>
            <dd className="mt-1.5">
              <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-brand pl-2.5 pr-4 text-[15px] font-extrabold text-white">
                <Gem size={18} className="fill-sky-200 text-white" strokeWidth={1.8} />
                {player.grade}
              </span>
            </dd>
            <Sparkle aria-hidden size={20} strokeWidth={0} className="absolute right-0 top-[38px] fill-amber-300" />
            <Sparkle aria-hidden size={13} strokeWidth={0} className="absolute -right-2 top-[60px] fill-amber-300" />
          </dl>
        </div>

        <div aria-hidden className="mt-5 border-t-[2.5px] border-dotted border-brand-dot" />

        <div className="mt-3 flex flex-col items-center">
          <Barcode code={player.memberCode} className="h-[36px] w-[210px] text-navy" />
          <p className="mt-2 text-[14px] font-bold">멤버십 바코드</p>
        </div>
      </section>

      {/* 시즌 엔딩 리워드 배너 */}
      <Link
        href="/quest"
        className="relative mt-[22px] block h-[115px] shrink-0 overflow-hidden rounded-[20px] border-[2px] border-white/80 shadow-card active:scale-[0.99]"
        style={{ background: "linear-gradient(100deg, #536acd 0%, #5f78d8 50%, #6680e2 100%)" }}
      >
        <Image
          src="/assets/chest.png"
          alt=""
          width={336}
          height={328}
          className="fade-x absolute bottom-0 left-[196px] h-full w-auto"
        />
        <div className="relative z-10 pl-[22px] pt-[16px] text-white">
          <p className="text-[24px] font-black tracking-tight drop-shadow-[0_2px_2px_rgb(20_30_100/0.3)]">
            시즌 엔딩 리워드
          </p>
          <p className="mt-1.5 text-[14.5px] font-medium leading-[1.45]">
            퀘스트를 완료하고
            <br />
            특별한 보상을 받아보세요!
          </p>
        </div>
        <span className="absolute right-3 top-1/2 z-10 flex h-[30px] w-[30px] -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow">
          <ArrowRight size={18} strokeWidth={2.6} />
        </span>
      </Link>
    </div>
  );
}

// 카드 모서리의 사선 점선 장식
function CornerHatch({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={`absolute h-5 w-5 text-brand-dot ${className}`}>
      <line
        x1="3"
        y1="3"
        x2="17"
        y2="17"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeDasharray="2.6 2"
        strokeLinecap="butt"
      />
    </svg>
  );
}
