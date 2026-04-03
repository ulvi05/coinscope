import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines multiple class value inputs into a single normalized Tailwind CSS class string.
 *
 * @param inputs - One or more class values (strings, arrays, objects, or conditional entries) that represent CSS classes
 * @returns A single class string with duplicate or conflicting Tailwind utilities merged and normalized
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number as a localized currency string.
 *
 * @param value - The numeric amount to format
 * @param currency - ISO 4217 currency code to use (default: `"USD"`)
 * @param locale - BCP 47 language tag for localization (default: `"en-US"`)
 * @returns The formatted currency string for `value` using the specified `locale` and `currency`
 */
export function formatCurrency(
  value: number,
  currency: string = "USD",
  locale: string = "en-US"
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}
