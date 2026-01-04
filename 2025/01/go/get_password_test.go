package main

import (
	"fmt"
	"testing"
)

func TestGetPassword_ValidCases(t *testing.T) {
	cases := []struct {
		input    string
		expected int
	}{
		{input: "", expected: 0},
		{input: "L1\nR1", expected: 0},
		{input: "L50", expected: 1},
		{input: "L50\nR100", expected: 2},
	}

	for _, tc := range cases {
		name := fmt.Sprintf(
			"should return %d when input is %v",
			tc.expected,
			tc.input,
		)

		t.Run(name, func(t *testing.T) {
			got, err := getPassword(tc.input, Start, Ring)
			if err != nil {
				t.Fatalf("expected no error, got %v", err)
			}

			if got != tc.expected {
				t.Fatalf("got %d, expected %d", got, tc.expected)
			}
		})
	}
}
