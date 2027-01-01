# Maximise Subsequences After One Insertion

**Difficulty:** Medium · **Source:** [LeetCode 2207](https://leetcode.com/problems/maximize-number-of-subsequences-in-a-string/)

## Problem

Add one of the two pattern characters anywhere, then count occurrences of the pattern as a subsequence.

## Example

```text
input:  "abdcdbc", "ac"
output: 4
```

## Approach

Insert the first character at the front or the second at the end; the gain is the count of the other one.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
