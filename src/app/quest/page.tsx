import type { Metadata } from "next";
import QuestScreen from "@/components/screens/QuestScreen";

export const metadata: Metadata = { title: "퀘스트 | 굿윌스토어 앱" };

export default function QuestPage() {
  return <QuestScreen />;
}
