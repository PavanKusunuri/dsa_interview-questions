# Count Subarrays With Even Odd Ratio II

**Difficulty:** Hard · **Source:** [LeetCode 4013](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-ii/)

## Problem

Count subarrays whose even-to-odd ratio is at most `a / b` (large input).

## Example

```text
input:  [1, 2, 1, 2], 3, 2
output: 7
```

## Approach

Score `+b` for even and `-a` for odd, then count **prefix pairs that do not rise** with a Fenwick tree.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
