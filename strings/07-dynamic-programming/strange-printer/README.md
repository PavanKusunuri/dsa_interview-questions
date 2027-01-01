# Strange Printer

**Difficulty:** Hard · **Source:** [LeetCode 664](https://leetcode.com/problems/strange-printer/)

## Problem

A printer prints a run of one letter per turn and may overwrite. Find the fewest turns to print `s`.

## Example

```text
input:  "aaabbb"
output: 2
```

## Approach

Interval DP. For `s[i..j]`, printing `s[i]` alone costs `1 + solve(i+1, j)`. If some `k` has `s[k] == s[i]`, the same stroke can cover both: `solve(i, k-1) + solve(k+1, j)`.

## Complexity

- Time: O(n^3)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
