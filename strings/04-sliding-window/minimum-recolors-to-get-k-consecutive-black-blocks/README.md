# Fewest Recolours for K Black Blocks

**Difficulty:** Easy · **Source:** [LeetCode 2379](https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/)

## Problem

Recolour as few `W` blocks as possible so there are `k` black ones in a row.

## Example

```text
input:  "WBBWWBBWBW", 7
output: 3
```

## Approach

Take the window of size `k` with the fewest whites.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
