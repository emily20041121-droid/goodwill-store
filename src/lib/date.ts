/** 오늘 날짜 (기기 시간 기준) "2026-12-16" */
export function todayKey(d = new Date()) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** "방금 전", "5분 전", "2시간 전", "3일 전" */
export function timeAgo(timestamp: number, now = Date.now()) {
  const min = Math.floor((now - timestamp) / 60000);
  if (min < 1) return "방금 전";
  if (min < 60) return `${min}분 전`;
  const hour = Math.floor(min / 60);
  if (hour < 24) return `${hour}시간 전`;
  return `${Math.floor(hour / 24)}일 전`;
}
