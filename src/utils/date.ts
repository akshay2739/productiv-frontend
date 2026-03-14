export function isToday(dateStr: string): boolean {
  const date = new Date(dateStr);
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

export function getElapsedTime(startTime: string): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  const start = new Date(startTime).getTime();
  const now = Date.now();
  const diffSeconds = Math.max(0, Math.floor((now - start) / 1000));

  const hours = Math.floor(diffSeconds / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;

  return { hours, minutes, seconds };
}

export function getProgressPercent(elapsed: number, target: number): number {
  if (target <= 0) return 0;
  return Math.min(100, (elapsed / target) * 100);
}
