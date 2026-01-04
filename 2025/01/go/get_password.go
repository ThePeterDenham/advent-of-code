package main

import (
	"bufio"
	"strings"
)

func getPassword(input string, start int, ring int) (int, error) {
	position := start
	password := 0

	scanner := bufio.NewScanner(strings.NewReader(input))
	for scanner.Scan() {
		line := strings.TrimSpace(scanner.Text())
		step, _ := parseLine(line)
		result := moveDial(position, step, ring)
		position = result.Position
		password += result.Crossings
	}

	return password, nil
}
