// API -> tarih kutusu: "15-10-2026" -> "2026-10-15"
export function apiToInput(date: string): string {
  const [gun, ay, yil] = date.split("-");
  return `${yil}-${ay}-${gun}`;
}

// tarih kutusu -> API: "2026-10-15" -> "15-10-2026"
export function inputToApi(date: string): string {
  const [yil, ay, gun] = date.split("-");
  return `${gun}-${ay}-${yil}`;
}

// <time dateTime="..."> için: "15-10-2026" + "14:00" -> "2026-10-15T14:00"
export function isoDateTime(date: string, time: string): string {
  const gun = apiToInput(date);
  return time ? `${gun}T${time}` : gun;
}
