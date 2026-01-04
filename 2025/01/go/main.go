package main

import (
	"fmt"
	"os"
)

func main() {
	data, err := os.ReadFile("../input.txt")
	if err != nil {
		panic(err)
	}

	password, err := getPassword(string(data), Start, Ring)
	if err != nil {
		panic(err)
	}

	fmt.Println(password)
}
