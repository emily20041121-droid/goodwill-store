import type { Metadata } from "next";
import CouponScreen from "@/components/screens/CouponScreen";

export const metadata: Metadata = { title: "할인쿠폰 | 굿윌스토어 앱" };

export default function CouponPage() {
  return <CouponScreen />;
}
