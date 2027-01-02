# Count Subarrays With Even Odd Ratio I

**Difficulty:** Medium · **Source:** [LeetCode 4011](https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/)

## Problem

Count subarrays whose even-to-odd ratio is at most `a / b`.

## Example

```text
input:  [1, 2, 1, 2], 3, 2
output: 7
```

## Approach

Score `+b` for even and `-a` for odd: count **prefix pairs that do not rise**.

## Complexity

- Time: O(n^2) worst
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
