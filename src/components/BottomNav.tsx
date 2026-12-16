"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag, TicketPercent, UsersRound, type LucideIcon } from "lucide-react";

const TABS: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/coupon", label: "쿠폰", icon: TicketPercent },
  { href: "/community", label: "커뮤니티", icon: UsersRound },
  { href: "/quest", label: "퀘스트", icon: Flag },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="하단 메뉴"
      className="absolute inset-x-0 bottom-0 z-20 rounded-t-[22px] bg-cream-tab pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_14px_-6px_rgb(40_52_140/0.3)]"
    >
      <ul className="flex h-[var(--tabbar-h)] items-center px-6">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className="flex flex-col items-center gap-0.5 text-navy transition active:scale-90"
              >
                <Icon
                  size={23}
                  strokeWidth={active ? 2.5 : 2}
                  className={active ? "fill-brand-tint" : ""}
                />
                <span className={`text-[12px] ${active ? "font-extrabold" : "font-semibold"}`}>
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
