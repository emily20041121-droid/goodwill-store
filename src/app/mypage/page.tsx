import type { Metadata } from "next";
import MyPageScreen from "@/components/screens/MyPageScreen";

export const metadata: Metadata = { title: "마이페이지 | 굿윌스토어 앱" };

export default function MyPage() {
  return <MyPageScreen />;
}
