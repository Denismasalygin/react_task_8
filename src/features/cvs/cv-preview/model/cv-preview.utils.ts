export function formatPreviewDate(date: string | null): string {
  if (!date) return "Present";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return date;

  const day = String(parsedDate.getUTCDate()).padStart(2, "0");
  const month = String(parsedDate.getUTCMonth() + 1).padStart(2, "0");
  const year = parsedDate.getUTCFullYear();

  return `${day}.${month}.${year}`;
}

export function formatProjectPeriod(
  startDate: string,
  endDate: string | null,
  present = "Present",
): string {
  return `${formatPreviewDate(startDate)} — ${endDate ? formatPreviewDate(endDate) : present}`;
}
