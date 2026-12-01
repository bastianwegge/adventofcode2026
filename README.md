# Advent of Code

This year for advent of code I'm switching languages and shells.

## Solutions

1. bash: `cat input.txt | sort | uniq --count | sort -r | head -n 3 | cut -f 5 -d ' ' | paste -sd "*" - | bc`
2. bash: `cat input.txt | sort | uniq --count | sort | head -n 3 | cut -f 5 -d ' ' | paste -sd "*" - | bc`
