# Advent of Code - Task 1

```bash
cat input.txt | sort | uniq --count | sort -r | head -n 3 | cut -f 5 -d ' ' | paste -sd "*" - | bc
```

## Solution 1

65837772

## Solution 2

```bash
cat input.txt | sort | uniq --count | sort | head -n 3 | cut -f 5 -d ' ' | paste -sd "*" - | bc
```

49776384
