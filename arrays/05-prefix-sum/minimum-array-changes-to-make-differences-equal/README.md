# Minimum Array Changes to Make Differences Equal

**Difficulty:** Medium · **Source:** [LeetCode 3224](https://leetcode.com/problems/minimum-array-changes-to-make-differences-equal/)

## Problem

Fewest replacements so every mirrored pair has the same difference.

## Example

```text
input:  [1, 0, 1, 2, 4, 3], 4
output: 2
```

## Approach

Each pair costs 0, 1 or 2 for a target `X`; tally its **current difference and largest reachable one**.

## Complexity

- Time: O(n + k)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
