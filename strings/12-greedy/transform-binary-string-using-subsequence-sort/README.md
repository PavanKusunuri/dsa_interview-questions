# Reachable Patterns by Sorting Subsequences

**Difficulty:** Medium · **Source:** [LeetCode 3998](https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/)

## Problem

Sorting any subsequence of a binary string is one operation. For each pattern with `?`, can some filling of it be reached from `s`?

## Example

```text
input:  "101", ["1?1", "0?1", "0?0"]
output: [true, true, false]
```

## Approach

Sorting only moves ones **to the right**. So a target is reachable if it has the same number of ones and every prefix has no more ones than `s`. To satisfy that, put the ones needed into the **last** `?` positions.

## Complexity

- Time: O(n * m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
