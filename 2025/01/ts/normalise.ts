export function normalise(number: number, ring: number): number {
  return ((number % ring) + ring) % ring;
}
