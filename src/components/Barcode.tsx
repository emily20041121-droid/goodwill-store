// 멤버십 바코드 (모양만). 같은 code면 항상 같은 무늬가 나옴
export default function Barcode({ code, className = "" }: { code: string; className?: string }) {
  const bars: { x: number; w: number }[] = [];
  let seed = [...code].reduce((acc, ch) => (Math.imul(acc, 31) + ch.charCodeAt(0)) >>> 0, 7);
  let x = 0;
  while (x < 200) {
    seed = (Math.imul(seed, 1103515245) + 12345) >>> 0;
    const w = 1 + (seed % 4); // 막대 두께 1~4
    const gap = 1 + ((seed >>> 8) % 3); // 간격 1~3
    bars.push({ x, w });
    x += w + gap;
  }

  return (
    <svg
      viewBox={`0 0 ${x} 48`}
      preserveAspectRatio="none"
      role="img"
      aria-label={`멤버십 바코드 ${code}`}
      className={className}
    >
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y={0} width={b.w} height={48} fill="currentColor" />
      ))}
    </svg>
  );
}
