"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag, House, MapPinned, TicketPercent, UsersRound, type LucideIcon } from "lucide-react";

type Tab = { href: string; label: string; icon: LucideIcon };

const LEFT: Tab[] = [
  { href: "/coupon", label: "쿠폰", icon: TicketPercent },
  { href: "/community", label: "커뮤니티", icon: UsersRound },
];
const RIGHT: Tab[] = [
  { href: "/quest", label: "퀘스트", icon: Flag },
  { href: "/map", label: "맵", icon: MapPinned },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function BottomNav() {
  const pathname = usePathname();
  const homeActive = pathname === "/";

  return (
    <nav
      aria-label="하단 메뉴"
      className="absolute inset-x-0 bottom-0 z-20 rounded-t-[22px] bg-cream-tab pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_14px_-6px_rgb(40_52_140/0.3)]"
    >
      {/* 가운데 홈 버튼을 정확히 중앙에 두려고 [왼쪽 절반 | 홈 | 오른쪽 절반] 3칸으로 나눔 */}
      <ul className="grid h-[var(--tabbar-h)] grid-cols-[1fr_76px_1fr] items-center px-3">
        <li className="flex">
          {LEFT.map((t) => (
            <TabLink key={t.href} tab={t} active={isActive(pathname, t.href)} />
          ))}
        </li>
        <li className="flex justify-center">
          <Link
            href="/"
            aria-label="홈"
            aria-current={homeActive ? "page" : undefined}
            className="-mt-7 flex flex-col items-center gap-0.5 text-navy transition active:scale-90"
          >
            <span
              className={`flex h-[54px] w-[54px] items-center justify-center rounded-full border-4 border-cream-tab text-white shadow-[0_4px_10px_-2px_rgb(40_52_140/0.45)] ${
                homeActive ? "bg-brand-deep" : "bg-brand"
              }`}
            >
              <House size={24} strokeWidth={2.4} />
            </span>
            <span className={`text-[12px] ${homeActive ? "font-extrabold" : "font-semibold"}`}>홈</span>
          </Link>
        </li>
        <li className="flex">
          {RIGHT.map((t) => (
            <TabLink key={t.href} tab={t} active={isActive(pathname, t.href)} />
          ))}
        </li>
      </ul>
    </nav>
  );
}

function TabLink({ tab: { href, label, icon: Icon }, active }: { tab: Tab; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className="flex flex-1 flex-col items-center gap-0.5 text-navy transition active:scale-90"
    >
      <Icon size={23} strokeWidth={active ? 2.5 : 2} className={active ? "fill-brand-tint" : ""} />
      <span className={`text-[12px] ${active ? "font-extrabold" : "font-semibold"}`}>{label}</span>
    </Link>
  );
}
