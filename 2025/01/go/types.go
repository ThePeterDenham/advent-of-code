package main

type Step struct {
	Direction byte
	Amount    int
}

type MoveResult struct {
	Position  int
	Crossings int
}
