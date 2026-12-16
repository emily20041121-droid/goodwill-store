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
    <div className="px-5">
      {/* 상단: 제목 + 양옆 성 */}
      <header className="relative h-[176px]">
        <Image
          src="/assets/castle-left.png"
          alt=""
          width={216}
          height={252}
          priority
          className="fade-edges absolute -left-6 top-[70px] w-[92px]"
        />
        <Image
          src="/assets/castle-right.png"
          alt=""
          width={294}
          height={264}
          priority
          className="fade-edges absolute -right-6 top-[60px] w-[124px]"
        />

        <button
          type="button"
          aria-label="설정"
          className="absolute right-0 top-4 rounded-full p-1.5 text-white drop-shadow active:scale-90"
        >
          <Settings size={26} strokeWidth={2.4} />
        </button>

        <h1 className="title-outline absolute left-[62px] top-[58px] text-[34px] font-black leading-[1.15]">
          오늘도
          <br />
          <span className="ml-7">굿윌스토어</span>
        </h1>
        <Sparkle
          aria-hidden
          size={22}
          className="absolute left-[188px] top-[60px] fill-white text-white drop-shadow"
        />
      </header>

      {/* PLAYER ID 카드 */}
      <section
        aria-label="내 회원 카드"
        className="relative rounded-[26px] bg-cream px-5 pb-4 pt-4 shadow-card"
      >
        <CornerTicks />

        <h2 className="flex items-center gap-2 text-[19px] font-extrabold tracking-tight">
          <span aria-hidden className="h-4 w-1.5 -skew-x-12 rounded-sm bg-brand-tint" />
          PLAYER ID
        </h2>

        <div className="mt-3 flex items-center gap-4">
          <Image
            src="/assets/avatar.png"
            alt="내 프로필 사진"
            width={300}
            height={294}
            className="h-[100px] w-[102px] rounded-2xl object-cover"
          />
          <div className="h-[92px] w-px bg-line" aria-hidden />
          <dl className="relative flex-1">
            <dt className="text-[12px] font-medium text-navy-soft">닉네임</dt>
            <dd className="text-[22px] font-extrabold leading-tight">{player.nickname}</dd>
            <dt className="mt-2 text-[12px] font-medium text-navy-soft">등급</dt>
            <dd className="mt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-brand to-brand-deep px-3 py-1.5 text-[14px] font-extrabold text-white shadow-[0_2px_0_rgb(23_25_85/0.25)]">
                <Gem size={16} className="fill-white/30" />
                {player.grade}
              </span>
            </dd>
            <Sparkle aria-hidden size={18} className="absolute right-1 top-8 fill-amber-300 text-amber-300" />
            <Sparkle aria-hidden size={11} className="absolute right-6 top-14 fill-amber-300 text-amber-300" />
          </dl>
        </div>

        <div className="mt-4 border-t-2 border-dashed border-brand-tint" aria-hidden />

        <div className="mt-3 flex flex-col items-center">
          <Barcode code={player.memberCode} className="h-12 w-[230px] text-navy" />
          <p className="mt-1.5 text-[13px] font-semibold">멤버십 바코드</p>
        </div>
      </section>

      {/* 시즌 엔딩 리워드 배너 */}
      <Link
        href="/quest"
        className="relative mt-4 block h-[112px] overflow-hidden rounded-[22px] border-2 border-white/70 shadow-card active:scale-[0.99]"
        style={{
          background:
            "radial-gradient(40% 50% at 75% 20%, rgb(255 255 255 / 0.35), transparent 70%), linear-gradient(105deg, #5b78ee 0%, #7d95f6 55%, #a6b9fc 100%)",
        }}
      >
        <div className="relative z-10 px-5 pt-4 text-white">
          <p className="text-[21px] font-extrabold tracking-tight drop-shadow-sm">시즌 엔딩 리워드</p>
          <p className="mt-1 text-[13px] font-medium leading-snug text-white/95">
            퀘스트를 완료하고
            <br />
            특별한 보상을 받아보세요!
          </p>
        </div>
        <Image
          src="/assets/chest.png"
          alt=""
          width={300}
          height={258}
          className="absolute bottom-0 right-10 w-[108px] fade-edges"
        />
        <span className="absolute right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow">
          <ArrowRight size={18} strokeWidth={2.6} />
        </span>
      </Link>
    </div>
  );
}

// 카드 네 모서리의 작은 사선 장식
function CornerTicks() {
  const base = "pointer-events-none absolute h-3 w-3 border-brand-tint";
  return (
    <>
      <span aria-hidden className={`${base} left-3 top-3 border-l-2 border-t-2 rounded-tl`} />
      <span aria-hidden className={`${base} right-3 top-3 border-r-2 border-t-2 rounded-tr`} />
      <span aria-hidden className={`${base} bottom-3 left-3 border-b-2 border-l-2 rounded-bl`} />
      <span aria-hidden className={`${base} bottom-3 right-3 border-b-2 border-r-2 rounded-br`} />
    </>
  );
}
