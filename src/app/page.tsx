import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkle } from "lucide-react";
import MyPageButton from "@/components/MyPageButton";
import PlayerCard from "@/components/PlayerCard";
import HomeCoupons from "@/components/HomeCoupons";

export default function Home() {
  return (
    // 화면 높이를 꽉 채우고, 남는 높이는 상단(하늘)이 가져감 → 배너 바로 밑에 마을이 붙음
    <div className="flex min-h-full flex-col px-6 pb-[calc(var(--tabbar-h)+var(--village-h)-6px)]">
      {/* 상단: 성·구름·제목이 가로로 이어진 한 장짜리 그림. 화면이 길면 위쪽 하늘만 늘어남 */}
      <header className="-mx-6 flex flex-1 flex-col justify-end pt-[calc(env(safe-area-inset-top)+28px)] bg-[linear-gradient(to_bottom,var(--color-sky-top)_0%,var(--color-sky-top)_calc(100%-60px),transparent_100%)]">
        <div className="@container relative">
          <Image
            src="/assets/header-home.webp"
            alt=""
            width={838}
            height={303}
            priority
            className="fade-bottom block w-full select-none"
          />
          {/* 제목은 그림이 아니라 글자 (그림 속 글씨는 지움). cqw = 그림 너비 기준이라 화면 폭이 달라도 그림과 같이 커지고 작아짐 */}
          <h1 className="title-home absolute left-[23%] top-[20%] text-[9.2cqw] font-extrabold leading-[1.2] tracking-[-0.02em] text-white">
            <span className="flex items-start gap-[2.4cqw]">
              오늘도
              <Sparkle aria-hidden strokeWidth={0} className="mt-[0.8cqw] size-[5.6cqw] fill-white" />
            </span>
            <span className="block pl-[6.6cqw]">굿윌스토어</span>
          </h1>
          {/* 그림 속 톱니바퀴 위에 겹친 실제 설정 버튼 */}
          <MyPageButton />
        </div>
      </header>

      {/* PLAYER ID 카드 (마이페이지에서 고친 정보가 반영됨) */}
      <PlayerCard className="-mt-3" />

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
