import type { Metadata } from "next";
import WriteScreen from "@/components/screens/WriteScreen";

export const metadata: Metadata = { title: "글쓰기 | 굿윌스토어 앱" };

export default function WritePage() {
  return <WriteScreen />;
}
