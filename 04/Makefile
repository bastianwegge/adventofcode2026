CXXFLAGS = -std=c++23 -Wall -Wextra -g -fsanitize=address,undefined

# `main` is built from main.cpp by make's built-in rule.
test: main
	./main

run: main
	./main input.txt

.PHONY: test run
