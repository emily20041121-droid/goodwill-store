"use client";

// 앱 전체 상태(출석, 쿠폰, 퀘스트, 게시글)를 브라우저(localStorage)에 저장.
// 서버/로그인 없이도 새로고침해도 유지됨. 나중에 DB 붙이면 이 파일만 바꾸면 됨.
import { useSyncExternalStore } from "react";
import type { Post, Comment } from "@/data/posts";

/** 마이페이지에서 고치는 내 정보 (회원카드·커뮤니티에 반영) */
export type Profile = {
  nickname: string;
  avatar: string | null; // 직접 올린 사진 (작게 줄인 data URL). 없으면 기본 사진
  storeId: string | null; // 자주 가는 매장
};

export type AppState = {
  profile: Profile;
  attendance: { count: number; lastDate: string | null };
  issuedCoupons: string[];
  couponIssuedAt: Record<string, number>; // 쿠폰별 발급 시각 (쿠폰 번호·QR에 사용)
  quests: {
    q1: { done: boolean };
    q2: { done: boolean; startedAt: number | null; found: string[] };
  };
  rewardClaimed: boolean;
  myPosts: Post[];
  myComments: Record<string, Comment[]>;
  liked: Record<string, boolean>;
  bookmarked: Record<string, boolean>;
};

const KEY = "goodwill-store:v1";

export const initialState: AppState = {
  profile: { nickname: "굿윌러", avatar: null, storeId: null },
  attendance: { count: 3, lastDate: null }, // 시안처럼 3회 출석한 상태로 시작
  issuedCoupons: [],
  couponIssuedAt: {},
  quests: { q1: { done: false }, q2: { done: false, startedAt: null, found: [] } },
  rewardClaimed: false,
  myPosts: [],
  myComments: {},
  liked: {},
  bookmarked: {},
};

let state: AppState = initialState;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw) as Partial<AppState>;
      state = {
        ...initialState,
        ...saved,
        quests: { ...initialState.quests, ...saved.quests },
        profile: { ...initialState.profile, ...saved.profile },
      };
    }
  } catch {
    // 저장된 값이 깨졌으면 처음 상태로 시작
  }
}

function getSnapshot() {
  load();
  return state;
}

function getServerSnapshot() {
  return initialState;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function update(updater: (s: AppState) => AppState) {
  load();
  state = updater(state);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // 저장 공간이 꽉 찬 경우: 화면에는 반영하고 저장만 건너뜀
  }
  listeners.forEach((l) => l());
}

export function useAppState() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** 쿠폰 받기: 이미 받은 쿠폰이면 아무 일도 안 함 */
export function issueCoupon(id: string) {
  update((st) =>
    st.issuedCoupons.includes(id)
      ? st
      : {
          ...st,
          issuedCoupons: [...st.issuedCoupons, id],
          couponIssuedAt: { ...st.couponIssuedAt, [id]: Date.now() },
        },
  );
}

/** 발표·테스트용: 출석·쿠폰·퀘스트·글을 처음으로 되돌림 (내 프로필은 그대로) */
export function resetAll() {
  update((st) => ({ ...initialState, profile: st.profile }));
}

export const DEFAULT_AVATAR = "/assets/avatar.webp";

/** 화면에 쓰는 내 정보: 사진이 없으면 기본 사진 */
export function useProfile() {
  const p = useAppState().profile;
  return { ...p, avatar: p.avatar ?? DEFAULT_AVATAR };
}
