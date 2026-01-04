package main

import (
	"fmt"
	"testing"
)

func TestParseLine_ValidCases(t *testing.T) {
	cases := []struct {
		input    string
		expected Step
	}{
		{
			input: "L12",
			expected: Step{
				Direction: 'L',
				Amount:    12,
			},
		},
		{
			input: "R01",
			expected: Step{
				Direction: 'R',
				Amount:    1,
			},
		},
	}

	for _, tc := range cases {
		name := fmt.Sprintf(
			"should return %c and %d when input is %v",
			tc.expected.Direction,
			tc.expected.Amount,
			tc.input,
		)
		t.Run(name, func(t *testing.T) {
			got, err := parseLine(tc.input)
			if err != nil {
				t.Fatalf("expected no error, got %v", err)
			}

			if got != tc.expected {
				t.Fatalf("got %+v, expected %+v", got, tc.expected)
			}
		})
	}
}
