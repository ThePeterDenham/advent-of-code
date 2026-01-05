package main

import (
	"fmt"
	"testing"
)

func TestMoveDial_ValidCases(t *testing.T) {
	const ring = 100

	cases := []struct {
		position int
		step     Step
		expected MoveResult
	}{
		{
			position: 50,
			step:     Step{Direction: 'R', Amount: 50},
			expected: MoveResult{Position: 0, Crossings: 1},
		},
		{
			position: 50,
			step:     Step{Direction: 'L', Amount: 50},
			expected: MoveResult{Position: 0, Crossings: 1},
		},
		{
			position: 99,
			step:     Step{Direction: 'R', Amount: 1},
			expected: MoveResult{Position: 0, Crossings: 1},
		},
		{
			position: 0,
			step:     Step{Direction: 'L', Amount: 1},
			expected: MoveResult{Position: 99, Crossings: 0},
		},
		{
			position: 10,
			step:     Step{Direction: 'R', Amount: 100},
			expected: MoveResult{Position: 10, Crossings: 1},
		},
		{
			position: 10,
			step:     Step{Direction: 'R', Amount: 250},
			expected: MoveResult{Position: 60, Crossings: 2},
		},
		{
			position: 80,
			step:     Step{Direction: 'R', Amount: 50},
			expected: MoveResult{Position: 30, Crossings: 1},
		},
	}

	for _, tc := range cases {
		name := fmt.Sprintf(
			"should return =%d when direction is %c and amount is %d",
			tc.position,
			tc.step.Direction,
			tc.step.Amount,
		)

		t.Run(name, func(t *testing.T) {
			got := moveDial(tc.position, tc.step, ring)

			if got != tc.expected {
				t.Fatalf("got %+v, expected %+v", got, tc.expected)
			}
		})
	}
}
