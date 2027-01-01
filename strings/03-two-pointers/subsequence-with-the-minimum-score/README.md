# Subsequence with Minimum Score

**Difficulty:** Hard · **Source:** [LeetCode 2565](https://leetcode.com/problems/subsequence-with-the-minimum-score/)

## Problem

Remove characters of `t` so the rest is a subsequence of `s`. The score is the span from the first to the last removed index.

## Example

```text
input:  "abacaba", "bzaa"
output: 1
```

## Approach

Removing one **whole block** is enough. Match `t`'s prefix from the left and its suffix from the right inside `s`, and find the smallest gap where they do not cross.

## Complexity

- Time: O(n + m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
