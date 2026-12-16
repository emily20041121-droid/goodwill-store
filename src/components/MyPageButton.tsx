import Link from "next/link";
import { UserRound } from "lucide-react";

/** 홈 상단 오른쪽: 마이페이지로 가는 버튼 (예전 톱니바퀴 자리) */
export default function MyPageButton() {
  return (
    <Link
      href="/mypage"
      aria-label="마이페이지"
      className="absolute right-[3.5%] top-[7%] flex flex-col items-center gap-0.5 text-white drop-shadow-[0_2px_4px_rgb(52_70_156/0.5)] active:scale-95"
    >
      <span className="flex size-[38px] items-center justify-center rounded-full border-2 border-white/90 bg-white/20 backdrop-blur-sm">
        <UserRound size={22} strokeWidth={2.4} />
      </span>
      <span className="text-[10.5px] font-bold">마이페이지</span>
    </Link>
  );
}
