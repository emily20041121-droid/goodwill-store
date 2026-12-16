import type { Metadata } from "next";
import { Suspense } from "react";
import CouponScreen from "@/components/screens/CouponScreen";

export const metadata: Metadata = { title: "할인쿠폰 | 굿윌스토어 앱" };

export default function CouponPage() {
  // 주소의 ?tab=issued 를 읽으려면 Suspense로 감싸야 함 (Next.js 규칙)
  return (
    <Suspense>
      <CouponScreen />
    </Suspense>
  );
}
