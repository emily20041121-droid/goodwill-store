import type { Metadata, Viewport } from "next";
import Image from "next/image";
import BottomNav from "@/components/BottomNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "굿윌스토어 앱",
  description: "굿윌스토어 방문·구매 경험 개선 앱 프로토타입 (P-실무 팀 프로젝트)",
};

export const viewport: Viewport = {
  themeColor: "#7c99fd",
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
          <main className="scrollbar-none relative z-10 flex-1 overflow-y-auto">{children}</main>

          {/* 하단: 마을 그림이 탭바 바로 위에 붙어 있음 (모든 화면 공통) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0">
            <Image
              src="/assets/village.webp"
              alt=""
              width={838}
              height={163}
              priority
              className="fade-top block w-full select-none"
            />
            {/* 탭바 둥근 모서리 뒤로 하늘 대신 마을 땅이 보이게: 마을 아랫부분을 뒤집어 이어 붙임 (탭바에 가려 모서리만 보임) */}
            <div className="relative h-[calc(var(--tabbar-h)+env(safe-area-inset-bottom))]">
              <Image
                src="/assets/village.webp"
                alt=""
                width={838}
                height={163}
                className="absolute inset-x-0 top-0 h-6 w-full -scale-y-100 select-none object-cover object-bottom"
              />
            </div>
          </div>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
