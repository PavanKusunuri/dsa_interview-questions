# Deletions to Make Counts Close

**Difficulty:** Medium · **Source:** [LeetCode 3085](https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/)

## Problem

Delete the fewest characters so any two remaining letter counts differ by at most `k`.

## Example

```text
input:  "aabcaba", 0
output: 3
```

## Approach

Try each existing count as the **minimum**: delete rarer letters entirely and trim the larger ones to `minimum + k`.

## Complexity

- Time: O(n + 26^2)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
