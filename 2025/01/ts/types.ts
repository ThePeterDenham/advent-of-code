export const RING = 100 as const;

export type Direction = "L" | "R";
export type Step = Readonly<{ direction: Direction; amount: number }>;
