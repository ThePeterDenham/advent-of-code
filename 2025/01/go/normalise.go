package main

func normalise(number int, ring int) int {
	r := number % ring
	if r < 0 {
		r += ring
	}
	return r
}
