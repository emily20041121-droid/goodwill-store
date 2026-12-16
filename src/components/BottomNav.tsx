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
      className="absolute inset-x-0 bottom-0 z-20 rounded-t-[28px] border-t border-white/80 bg-cream-tab px-6 pt-3 pb-[max(14px,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_-8px_rgb(40_52_140/0.35)]"
    >
      <ul className="flex items-center justify-between">
        {TABS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className="group flex flex-col items-center gap-1 py-1"
              >
                <span
                  className={`flex h-9 w-12 items-center justify-center rounded-xl transition ${
                    active ? "bg-navy text-white" : "text-navy group-active:scale-90"
                  }`}
                >
                  <Icon size={24} strokeWidth={active ? 2.4 : 2} />
                </span>
                <span className={`text-[13px] ${active ? "font-bold" : "font-semibold"} text-navy`}>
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
