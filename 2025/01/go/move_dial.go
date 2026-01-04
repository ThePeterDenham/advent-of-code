package main

func moveDial(position int, step Step, ring int) MoveResult {
	amount := step.Amount
	direction := step.Direction

	fullTurns := amount / ring
	remainder := amount % ring

	crossings := fullTurns

	if remainder > 0 {
		if direction == 'R' {
			distanceToZero := (ring - position) % ring
			if distanceToZero != 0 && remainder >= distanceToZero {
				crossings++
			}
		} else {
			distanceToZero := position
			if distanceToZero != 0 && remainder >= distanceToZero {
				crossings++
			}
		}
	}

	signed := remainder
	if direction == 'L' {
		signed = -remainder
	}
	finalPosition := normalise(position+signed, ring)

	return MoveResult{
		Position:  finalPosition,
		Crossings: crossings,
	}
}
