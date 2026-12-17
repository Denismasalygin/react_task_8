import { DATE_DIGITS_LENGTH } from "./cv-projects.constants";

export function getDateSeparator(locale: string): string {
  return locale.startsWith("ru") ? "." : "/";
}

export function getDatePlaceholder(locale: string): string {
  return locale.startsWith("ru") ? "ДД.ММ.ГГГГ" : "DD/MM/YYYY";
}

export function getTodayDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatDateInput(value: string, separator: string): string {
  const digits = value.replace(/\D/g, "").slice(0, DATE_DIGITS_LENGTH);

  if (digits.length <= 2) return digits;

  if (digits.length <= 4) {
    return `${digits.slice(0, 2)}${separator}${digits.slice(2)}`;
  }

  return `${digits.slice(0, 2)}${separator}${digits.slice(2, 4)}${separator}${digits.slice(4)}`;
}

export function formatStoredDate(value: string | null, separator: string): string {
  if (!value) return "";

  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);

  if (!match) return "";

  const [, year, month, day] = match;

  return `${day}${separator}${month}${separator}${year}`;
}

export function parseDate(value: string, separator: string): string | null {
  const parts = value.split(separator);

  if (parts.length !== 3 || parts.some((part) => !part)) {
    return null;
  }

  const [day, month, year] = parts;

  if (day.length !== 2 || month.length !== 2 || year.length !== 4) {
    return null;
  }

  const dayNumber = Number(day);
  const monthNumber = Number(month);
  const yearNumber = Number(year);

  const date = new Date(Date.UTC(yearNumber, monthNumber - 1, dayNumber));

  if (
    date.getUTCFullYear() !== yearNumber ||
    date.getUTCMonth() !== monthNumber - 1 ||
    date.getUTCDate() !== dayNumber
  ) {
    return null;
  }

  return `${year}-${month}-${day}`;
}
