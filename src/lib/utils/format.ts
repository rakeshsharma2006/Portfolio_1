export function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, "").trim();
}
