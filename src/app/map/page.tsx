import type { Metadata } from "next";
import MapScreen from "@/components/screens/MapScreen";

export const metadata: Metadata = { title: "매장 찾기 | 굿윌스토어 앱" };

export default function MapPage() {
  return <MapScreen />;
}
