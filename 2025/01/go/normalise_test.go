package main

import (
	"fmt"
	"testing"
)

func TestNormalise_ValidCases(t *testing.T) {
	cases := []struct {
		number   int
		ring     int
		expected int
	}{
		{
			number:   101,
			ring:     100,
			expected: 1,
		},
	}

	for _, tc := range cases {
		t.Run(
			fmt.Sprintf("should return %d when number is %d", tc.expected, tc.number),
			func(t *testing.T) {
				got := normalise(tc.number, tc.ring)

				if got != tc.expected {
					t.Fatalf("got %d, expected %d", got, tc.expected)
				}
			},
		)
	}
}
