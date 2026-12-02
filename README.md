# Advent of Code

This year for advent of code I'm switching languages and shells.

## Solutions

1. bash:
```
cat input.txt |          # read the file
    sort |                 # sort lines so duplicates are next to each other
    uniq --count |         # merge duplicates, prefix each line with its count
    sort -r |              # sort in reverse order, highest counts first
    head -n 3 |            # keep the top 3 lines
    cut -f 5 -d ' ' |      # take field 5, split on single spaces
    paste -sd "*" - |      # join the values into one line: a*b*c
    bc                     # calculate the product
```
2. bash:
```
cat input.txt |          # read the file
    sort |                 # sort lines so duplicates are next to each other
    uniq --count |         # merge duplicates, prefix each line with its count
    sort -r |              # sort in order, highest counts first
    head -n 3 |            # keep the top 3 lines
    cut -f 5 -d ' ' |      # take field 5, split on single spaces
    paste -sd "*" - |      # join the values into one line: a*b*c
    bc                     # calculate the product
```
