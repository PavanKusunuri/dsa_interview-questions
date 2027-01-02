# Wiggle Subsequence

**Difficulty:** Medium · **Source:** [LeetCode 376](https://leetcode.com/problems/wiggle-subsequence/)

## Problem

Longest subsequence whose successive differences alternate in sign.

## Example

```text
input:  [1, 7, 4, 9, 2, 5]
output: 6
```

## Approach

Keep the best length ending on a **rise** and on a **fall**; each step extends the other.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
