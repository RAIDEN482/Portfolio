/**
 * utils.ts
 * ----------------------------------------------------------------------------
 * Small, shared helper functions used across components.
 */

import { type ClassValue, clsx } from "clsx";

/** Merge conditional class names into a single string. */
export function cn(...inputs: ClassValue[]) {
  return clsx(...inputs);
}

/** Clamp a number between a min and max value. */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/** Linearly interpolate between two numbers. */
export function lerp(start: number, end: number, t: number) {
  return start + (end - start) * t;
}

/** Map a value from one range to another. */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
) {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}
