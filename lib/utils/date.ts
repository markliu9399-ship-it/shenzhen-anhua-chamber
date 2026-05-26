export function formatNewsDate(dateStr: string): { day: string; month: string; full: string } {
  const d = new Date(dateStr);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return {
    day,
    month,
    full: `${d.getFullYear()}-${month}-${day}`,
  };
}

export function cnDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}
