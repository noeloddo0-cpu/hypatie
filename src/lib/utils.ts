import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Formate un nombre en français : virgule décimale, espace fine pour les milliers. */
export function formatNumberFr(value: number, digits = 2): string {
  return value.toLocaleString("fr-FR", { maximumFractionDigits: digits });
}

export function scoreLabel(score: number, maxScore: number): string {
  const rounded = Math.round(score * 2) / 2;
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(".", ",");
  return `${text} / ${Math.round(maxScore * 2) / 2}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
