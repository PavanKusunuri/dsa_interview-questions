# Minimum Deletions to Balance a-b String

**Difficulty:** Medium · **Source:** [LeetCode 1653](https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/)

## Problem

Delete the fewest characters so no `b` comes before an `a`.

## Example

```text
input:  "aababbab"
output: 2
```

## Approach

The mirror of monotone flipping: at each `a`, either delete it, or delete all earlier `b`s.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
