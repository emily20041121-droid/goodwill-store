import type { Metadata, Viewport } from "next";
import Image from "next/image";
import BottomNav from "@/components/BottomNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "굿윌스토어 앱",
  description: "굿윌스토어 방문·구매 경험 개선 앱 프로토타입 (P-실무 팀 프로젝트)",
};

export const viewport: Viewport = {
  themeColor: "#839cfc",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        {/* 폰 한 대 크기의 앱 화면. PC에서는 가운데 정렬 */}
        <div className="sky-bg relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden shadow-2xl">
          {/* 하단 마을 그림: 모든 화면 공통 배경 */}
          <Image
            src="/assets/village.png"
            alt=""
            width={1017}
            height={228}
            priority
            className="fade-top pointer-events-none absolute inset-x-0 bottom-[64px] w-full select-none"
          />

          <main className="scrollbar-none relative z-10 flex-1 overflow-y-auto pb-28">
            {children}
          </main>

          <BottomNav />
        </div>
      </body>
    </html>
  );
}
