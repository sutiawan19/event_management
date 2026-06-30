import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatNumber(num: number): string {
  return num.toLocaleString("id-ID");
}

export function generateCode(): string {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}
