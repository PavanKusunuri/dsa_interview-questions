# Delete Operation for Two Strings

**Difficulty:** Medium · **Source:** [LeetCode 583](https://leetcode.com/problems/delete-operation-for-two-strings/)

## Problem

Find the fewest single-character deletions (from either string) that make them equal.

## Example

```text
input:  "sea", "eat"
output: 2
```

## Approach

Keep the longest common subsequence and delete everything else: `n + m - 2 * LCS`.

## Complexity

- Time: O(n * m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
