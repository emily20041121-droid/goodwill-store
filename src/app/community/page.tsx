import type { Metadata } from "next";
import CommunityScreen from "@/components/screens/CommunityScreen";

export const metadata: Metadata = { title: "커뮤니티 | 굿윌스토어 앱" };

export default function CommunityPage() {
  return <CommunityScreen />;
}
