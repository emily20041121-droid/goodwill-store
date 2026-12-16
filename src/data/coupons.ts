// 파밍패스: 출석 횟수에 따라 열리는 쿠폰
export const ATTENDANCE_GOAL = 10;

export const passCoupons = [
  { id: "pass-3", need: 3, label: "10% 할인" },
  { id: "pass-6", need: 6, label: "30% 할인" },
  { id: "pass-10", need: 10, label: "50% 할인" },
] as const;

// 발급 가능한 쿠폰: 출석과 상관없는 일반 쿠폰
export type GeneralCoupon = {
  id: string;
  tag: string;
  label: string;
  desc: string;
  requiresQuests?: boolean; // 퀘스트 2개 완료해야 발급 가능
};

export const generalCoupons: GeneralCoupon[] = [
  { id: "welcome", tag: "첫 방문", label: "5% 할인", desc: "매장 첫 방문 시 사용" },
  { id: "donate", tag: "기부 감사", label: "1,000원", desc: "물품 기부 1건당 1장" },
  { id: "eco-bag", tag: "장바구니", label: "500원", desc: "개인 장바구니 지참 시" },
  {
    id: "quest-reward",
    tag: "시즌 보상",
    label: "20% 할인",
    desc: "퀘스트 2개 완료 시 발급",
    requiresQuests: true,
  },
];
