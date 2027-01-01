# Non-Zero Digits Times their Sum, per Query

**Difficulty:** Medium · **Source:** [LeetCode 3756](https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/)

## Problem

For each range, join its non-zero digits into `x` and return `x` times their digit sum, modulo 1e9+7.

## Example

```text
input:  "10203004", [[0, 7], [1, 3], [4, 6]]
output: [12340, 4, 9]
```

## Approach

Keep prefix values of the joined number, prefix digit sums and the count of non-zero digits; a range value is a **prefix difference shifted** by a power of ten.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
