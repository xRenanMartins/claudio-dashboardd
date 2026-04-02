export function hojeISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function addDays(isoDate: string, n: number): string {
  const d = new Date(isoDate + "T12:00:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

export function diffDays(a: string, b: string): number {
  return Math.round((+new Date(b) - +new Date(a)) / 86400000);
}
