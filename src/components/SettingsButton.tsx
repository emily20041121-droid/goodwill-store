"use client";

import { resetAll } from "@/lib/store";

/** 홈 그림 속 톱니바퀴 위에 겹친 버튼: 발표·시연용으로 진행 상황을 처음으로 되돌림 */
export default function SettingsButton() {
  function onClick() {
    if (window.confirm("출석·쿠폰·퀘스트·내가 쓴 글을 모두 처음 상태로 되돌릴까요?")) {
      resetAll();
      window.alert("처음 상태로 되돌렸어요.");
    }
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="설정: 진행 상황 초기화"
      className="absolute left-[86.5%] top-[8%] h-[22%] w-[9.5%] rounded-full active:bg-white/20"
    />
  );
}
