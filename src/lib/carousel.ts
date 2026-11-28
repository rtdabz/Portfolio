/**
 * Wraps a carousel or gallery index cleanly within `[0, total - 1]`.
 */
export function wrapCircularIndex(index: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((index % total) + total) % total;
}
