# Final Two Digits Equal? II

**Difficulty:** Hard · **Source:** [LeetCode 3463](https://leetcode.com/problems/check-if-digits-are-equal-in-string-after-operations-ii/)

## Problem

The same question for strings of length up to 100,000.

## Example

```text
input:  "3902"
output: true
```

## Approach

The two results are **binomial-weighted sums**. Compute `C(n-2, i)` mod 2 and mod 5 with **Lucas' theorem** and combine them into mod 10.

## Complexity

- Time: O(n log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
