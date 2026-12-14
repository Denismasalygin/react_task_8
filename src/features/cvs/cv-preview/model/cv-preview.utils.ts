export function formatPreviewDate(date: string | null): string {
  if (!date) return "Present";

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) return date;

  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

export function formatProjectPeriod(startDate: string, endDate: string | null): string {
  return `${formatPreviewDate(startDate)} — ${formatPreviewDate(endDate)}`;
}

export function getProfessionalTitle(cvName: string): string {
  const match = cvName.match(/^[^w]+/);

  if (match) return match[0].trim();

  return cvName;
}
