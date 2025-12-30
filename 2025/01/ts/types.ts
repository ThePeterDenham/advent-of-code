export type Direction = "L" | "R";
export type Step = Readonly<{ direction: Direction; amount: number }>;
export type MoveResult = {
  position: number;
  zeroCrossings: number;
};
