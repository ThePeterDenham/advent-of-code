package main

import (
	"strconv"
)

func parseLine(line string) (Step, error) {
	dir := line[0]
	amount, _ := strconv.Atoi(line[1:])

	return Step{
		Direction: dir,
		Amount:    amount,
	}, nil
}
