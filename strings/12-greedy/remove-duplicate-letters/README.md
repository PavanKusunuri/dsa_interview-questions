# Remove Duplicate Letters

**Difficulty:** Medium · **Source:** [LeetCode 316](https://leetcode.com/problems/remove-duplicate-letters/)

## Problem

Keep each letter exactly once so the result is lexicographically smallest (order preserved). Same as Smallest Subsequence of Distinct Characters.

## Example

```text
input:  "bcabc"
output: "abc"
```

## Approach

**Monotonic stack.** Before adding a letter, pop larger letters that **appear again later**. Skip letters already in the stack.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
