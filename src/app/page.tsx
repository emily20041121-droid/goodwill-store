import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, Sparkle } from "lucide-react";
import Barcode from "@/components/Barcode";
import SettingsButton from "@/components/SettingsButton";
import HomeCoupons from "@/components/HomeCoupons";
import { player } from "@/data/player";

export default function Home() {
  return (
    // 화면 높이를 꽉 채우고, 남는 높이는 상단(하늘)이 가져감 → 배너 바로 밑에 마을이 붙음
    <div className="flex min-h-full flex-col px-[18px] pb-[calc(var(--tabbar-h)+var(--village-h)-6px)]">
      {/* 상단: 성·구름·제목이 가로로 이어진 한 장짜리 그림. 화면이 길면 위쪽 하늘만 늘어남 */}
      <header className="-mx-[18px] flex flex-1 flex-col justify-end bg-[linear-gradient(to_bottom,var(--color-sky-top)_0%,var(--color-sky-top)_calc(100%-60px),transparent_100%)]">
        <div className="relative">
          <Image
            src="/assets/header.webp"
            alt=""
            width={838}
            height={303}
            priority
            className="fade-bottom block w-full select-none"
          />
          <h1 className="sr-only">오늘도 굿윌스토어</h1>
          {/* 그림 속 톱니바퀴 위에 겹친 실제 설정 버튼 */}
          <SettingsButton />
        </div>
      </header>

      {/* PLAYER ID 카드: 가로형 신분증(ID카드) 레이아웃 */}
      <section
        aria-label="내 회원 카드"
        className="relative z-10 -mt-3 overflow-hidden rounded-[20px] bg-cream shadow-card"
      >
        <div className="flex gap-3.5 px-4 pb-3 pt-4">
          {/* 사진 + 아래 작은 안내문 */}
          <div className="w-[96px] shrink-0">
            <Image
              src="/assets/avatar.webp"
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
                <dd className="text-[17px] font-black leading-tight">{player.nickname}</dd>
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
          <p className="truncate text-[12px] font-extrabold tracking-wide">{player.nickname} | GOODWILL PLAYER</p>
        </div>
      </section>

      {/* 시즌 엔딩 리워드 배너 */}
      <Link
        href="/quest"
        className="relative mt-[22px] block h-[115px] shrink-0 overflow-hidden rounded-[20px] border-[2px] border-white/80 shadow-card active:scale-[0.99]"
        style={{ background: "linear-gradient(100deg, #536acd 0%, #5f78d8 50%, #6680e2 100%)" }}
      >
        <Image
          src="/assets/chest.webp"
          alt=""
          width={244}
          height={230}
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

      {/* 이벤트 배너 밑: 바로 받을 수 있는 쿠폰 */}
      <HomeCoupons />
    </div>
  );
}
