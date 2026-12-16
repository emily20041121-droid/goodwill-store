"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Camera, RotateCcw } from "lucide-react";
import PlayerCard from "@/components/PlayerCard";
import { shrinkImage } from "@/components/screens/WriteScreen";
import { PageHeader, card, screen, useToast } from "@/components/ui";
import { player } from "@/data/player";
import { REGIONS, stores } from "@/data/stores";
import { DEFAULT_AVATAR, resetAll, update, useAppState } from "@/lib/store";

const NICK_MAX = 10;

/**
 * 마이페이지: 회원카드에 들어가는 내 정보(사진·닉네임·자주 가는 매장)를 고침.
 * 위 카드는 입력하는 대로 바로 미리보기, '저장'을 눌러야 홈·커뮤니티에 반영.
 */
export default function MyPageScreen() {
  const saved = useAppState().profile;
  const [toast, showToast] = useToast();
  // 처음 열 때 저장된 값으로 시작 (key 로 다시 그려서 맞춤)
  return <ProfileForm key={JSON.stringify(saved)} saved={saved} toast={toast} showToast={showToast} />;
}

function ProfileForm({
  saved,
  toast,
  showToast,
}: {
  saved: ReturnType<typeof useAppState>["profile"];
  toast: React.ReactNode;
  showToast: (m: string) => void;
}) {
  const [nickname, setNickname] = useState(saved.nickname);
  const [avatar, setAvatar] = useState(saved.avatar);
  const [storeId, setStoreId] = useState(saved.storeId ?? "");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const nick = nickname.trim();
  const changed = nick !== saved.nickname || avatar !== saved.avatar || (storeId || null) !== saved.storeId;
  const canSave = nick.length > 0 && changed && !busy;

  async function pickPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      setAvatar(await shrinkImage(file, 320)); // 카드용이라 작게 줄여서 저장
    } catch {
      alert("사진을 불러오지 못했어요. 다른 사진으로 시도해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (!canSave) return;
    update((st) => ({ ...st, profile: { nickname: nick, avatar, storeId: storeId || null } }));
    showToast("저장했어요! 홈 회원카드에 반영됐어요");
  }

  function reset() {
    if (window.confirm("출석·쿠폰·퀘스트·내가 쓴 글을 모두 처음 상태로 되돌릴까요? (내 정보는 그대로예요)")) {
      resetAll();
      showToast("처음 상태로 되돌렸어요");
    }
  }

  // 미리보기: 입력 중인 값을 카드에 바로 보여줌
  const preview = { nickname: nick || "닉네임", avatar: avatar ?? DEFAULT_AVATAR, storeId: storeId || null };

  return (
    <div className={screen}>
      <PageHeader title="마이페이지" back="/" />

      <PlayerCard preview={preview} />
      <p className="mt-2 text-center text-[11.5px] font-medium text-white/90">입력하면 위 카드에 바로 미리 보여요</p>

      <form onSubmit={save} className={`${card} mt-4 space-y-5 p-5`}>
        {/* 사진 */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="relative shrink-0 active:scale-95"
            aria-label="프로필 사진 바꾸기"
          >
            <Image
              src={avatar ?? DEFAULT_AVATAR}
              alt=""
              width={80}
              height={80}
              className="size-20 rounded-[16px] object-cover"
            />
            <span className="absolute -bottom-1.5 -right-1.5 flex size-8 items-center justify-center rounded-full border-[3px] border-cream bg-brand text-white">
              <Camera size={15} strokeWidth={2.4} />
            </span>
          </button>
          <div className="min-w-0">
            <p className="text-[15px] font-extrabold">프로필 사진</p>
            <p className="mt-0.5 text-[12px] text-navy-soft">사진을 눌러서 앨범에서 골라요</p>
            {avatar && (
              <button
                type="button"
                onClick={() => setAvatar(null)}
                className="mt-1.5 text-[12px] font-bold text-brand underline-offset-2 active:underline"
              >
                기본 사진으로
              </button>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickPhoto} />
        </div>

        {/* 닉네임 */}
        <label className="block">
          <span className="flex items-baseline justify-between">
            <span className="text-[15px] font-extrabold">닉네임</span>
            <span className="text-[11px] text-navy-soft">
              {nickname.length}/{NICK_MAX}
            </span>
          </span>
          <input
            value={nickname}
            onChange={(e) => setNickname(e.target.value.slice(0, NICK_MAX))}
            placeholder="카드와 커뮤니티에 보이는 이름"
            className="mt-2 h-12 w-full rounded-[14px] border-2 border-line bg-white px-4 text-[15px] font-bold outline-none focus:border-brand"
          />
        </label>

        {/* 자주 가는 매장 */}
        <label className="block">
          <span className="text-[15px] font-extrabold">자주 가는 매장</span>
          <select
            value={storeId}
            onChange={(e) => setStoreId(e.target.value)}
            className="mt-2 h-12 w-full rounded-[14px] border-2 border-line bg-white px-3 text-[15px] font-bold outline-none focus:border-brand"
          >
            <option value="">선택 안 함</option>
            {REGIONS.filter((r) => r !== "전체").map((r) => (
              <optgroup key={r} label={r}>
                {stores
                  .filter((s) => s.region === r)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <span className="mt-1.5 block text-[11.5px] text-navy-soft">
            카드 아래 띠에 &lsquo;OO점 단골&rsquo;로 보여요
          </span>
        </label>

        {/* 바꿀 수 없는 정보 */}
        <dl className="grid grid-cols-2 gap-3 rounded-[14px] bg-brand-tint/60 p-3.5">
          <div>
            <dt className="text-[11px] font-bold text-navy-soft">등급</dt>
            <dd className="text-[14px] font-extrabold">{player.grade}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold text-navy-soft">회원번호</dt>
            <dd className="font-mono text-[13px] font-bold">{player.memberCode}</dd>
          </div>
          <p className="col-span-2 text-[11px] text-navy-soft">등급은 퀘스트·방문으로 올라가요</p>
        </dl>

        <button
          type="submit"
          disabled={!canSave}
          className="h-[52px] w-full rounded-[16px] bg-brand text-[16px] font-extrabold text-white shadow-[0_3px_0_rgb(23_25_85/0.2)] active:scale-[0.99] disabled:bg-line disabled:text-navy/40 disabled:shadow-none"
        >
          {changed ? "저장하기" : "저장됨"}
        </button>
      </form>

      {/* 발표·시연용 (예전 톱니바퀴 기능) */}
      <button
        type="button"
        onClick={reset}
        className="mx-auto mt-5 flex items-center gap-1.5 rounded-full bg-white/25 px-4 py-2 text-[12.5px] font-bold text-white backdrop-blur-sm active:bg-white/40"
      >
        <RotateCcw size={14} strokeWidth={2.6} />
        진행 상황 초기화 (시연용)
      </button>

      {toast}
    </div>
  );
}
