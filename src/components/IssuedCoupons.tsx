"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Maximize2, TicketX, X } from "lucide-react";
import { couponCode, findCoupon, type CouponInfo } from "@/data/coupons";
import { player } from "@/data/player";
import { useAppState } from "@/lib/store";
import { card } from "@/components/ui";

type Issued = CouponInfo & { code: string; issuedAt: number | null; qr: string };

/** QR 안에 들어가는 내용: 매장 계산대에서 찍으면 쿠폰 번호 + 회원 번호가 읽힘 */
function qrPayload(code: string) {
  return `GOODWILL-COUPON:${code}:${player.memberCode}`;
}

function formatDate(ts: number) {
  const d = new Date(ts);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

/** 쿠폰 화면 '발급된 쿠폰' 탭: 받은 쿠폰마다 QR코드 */
export default function IssuedCoupons() {
  const s = useAppState();
  const [open, setOpen] = useState<Issued | null>(null);

  const list: Issued[] = s.issuedCoupons
    .map((id): Issued | null => {
      const info = findCoupon(id);
      if (!info) return null;
      const issuedAt = s.couponIssuedAt?.[id] ?? null;
      // 예전에 받은 쿠폰(발급 시각 기록 전)은 순서 번호로 쿠폰 번호를 만듦
      const code = couponCode(id, issuedAt ?? s.issuedCoupons.indexOf(id) + 1);
      return { ...info, code, issuedAt, qr: qrPayload(code) };
    })
    .filter((c): c is Issued => c !== null)
    .reverse(); // 최근에 받은 쿠폰이 위로

  if (list.length === 0) {
    return (
      <section className={`${card} mt-3 flex flex-col items-center px-5 py-10 text-center`}>
        <TicketX size={40} className="text-brand/60" />
        <p className="mt-3 text-[16px] font-extrabold">아직 받은 쿠폰이 없어요</p>
        <p className="mt-1 text-[13px] font-medium text-navy-soft">홈에서 쿠폰을 다운로드하거나 출석 쿠폰을 받아보세요</p>
        <Link
          href="/"
          className="mt-4 rounded-full bg-brand px-5 py-2.5 text-[14px] font-bold text-white shadow-[0_2px_0_rgb(23_25_85/0.2)] active:scale-95"
        >
          쿠폰 받으러 가기
        </Link>
      </section>
    );
  }

  return (
    <>
      <p className="mt-3 px-1 text-[13px] font-bold text-navy-soft">
        보유 쿠폰 <span className="text-brand">{list.length}장</span> · 계산할 때 QR을 보여주세요
      </p>
      <ul className="mt-2 space-y-3">
        {list.map((c) => (
          <li key={c.id}>
            <CouponTicket coupon={c} onOpen={() => setOpen(c)} />
          </li>
        ))}
      </ul>
      {open && <QrModal coupon={open} onClose={() => setOpen(null)} />}
    </>
  );
}

function CouponTicket({ coupon: c, onOpen }: { coupon: Issued; onOpen: () => void }) {
  return (
    <article className="relative flex overflow-hidden rounded-[18px] bg-cream shadow-card">
      <div className="min-w-0 flex-1 py-4 pl-4 pr-3">
        <span className="rounded-full bg-brand-tint px-2 py-0.5 text-[11px] font-bold text-brand-deep">{c.tag}</span>
        <p className="mt-2 text-[26px] font-black leading-none tracking-tight">{c.label}</p>
        <p className="mt-1.5 truncate text-[12px] font-medium text-navy-soft">{c.desc}</p>
        <p className="mt-2.5 font-mono text-[11px] font-semibold tracking-wide text-navy/70">{c.code}</p>
        {c.issuedAt && (
          <p className="text-[11px] font-medium text-navy-soft">{formatDate(c.issuedAt)} 발급</p>
        )}
      </div>

      {/* 절취선 + 위아래 반원 홈 */}
      <div aria-hidden className="relative my-3 border-l-2 border-dashed border-[#c3cff8]">
        <span className="absolute -left-[9px] -top-[21px] h-4 w-4 rounded-full bg-sky-mid" />
        <span className="absolute -bottom-[21px] -left-[9px] h-4 w-4 rounded-full bg-sky-mid" />
      </div>

      <button
        type="button"
        onClick={onOpen}
        aria-label={`${c.label} 쿠폰 QR 크게 보기`}
        className="flex w-[112px] shrink-0 flex-col items-center justify-center gap-1 px-3 active:scale-95"
      >
        <span className="rounded-[10px] border border-line bg-white p-1.5">
          <QRCodeSVG value={c.qr} size={76} level="M" fgColor="#171955" />
        </span>
        <span className="flex items-center gap-0.5 text-[11px] font-bold text-brand">
          <Maximize2 size={11} strokeWidth={2.6} />
          크게 보기
        </span>
      </button>
    </article>
  );
}

/** 계산대에서 찍기 쉽게 QR을 크게 */
function QrModal({ coupon: c, onClose }: { coupon: Issued; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${c.label} 쿠폰 QR`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 px-6 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[340px] rounded-[26px] bg-cream px-6 pb-6 pt-7 text-center shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="absolute right-3 top-3 rounded-full p-1.5 text-navy-soft active:bg-line"
        >
          <X size={22} />
        </button>
        <span className="rounded-full bg-brand-tint px-2.5 py-0.5 text-[12px] font-bold text-brand-deep">{c.tag}</span>
        <p className="mt-2 text-[30px] font-black tracking-tight">{c.label}</p>
        <div className="mx-auto mt-4 w-fit rounded-[16px] border border-line bg-white p-4">
          <QRCodeSVG value={c.qr} size={208} level="M" fgColor="#171955" marginSize={0} />
        </div>
        <p className="mt-3 font-mono text-[13px] font-bold tracking-wide">{c.code}</p>
        <p className="mt-1 text-[13px] font-medium text-navy-soft">계산대에서 이 QR을 보여주세요</p>
      </div>
    </div>
  );
}
