# Split String into Fibonacci Sequence

**Difficulty:** Medium · **Source:** [LeetCode 842](https://leetcode.com/problems/split-array-into-fibonacci-sequence/)

## Problem

Split the digits into a Fibonacci-like list (each value fits in 32 bits), or return `[]`.

## Example

```text
input:  "1101111"
output: [11, 0, 11, 11]   (other answers are also valid)
```

## Approach

Backtrack over the next number, pruning when it has a leading zero, exceeds 2^31 - 1, or is larger than the required sum.

## Complexity

- Time: O(n^2) in practice, thanks to pruning
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
