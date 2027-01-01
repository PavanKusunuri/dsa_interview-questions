# Smallest String within a Shift Budget

**Difficulty:** Medium · **Source:** [LeetCode 3106](https://leetcode.com/problems/lexicographically-smallest-string-after-operations-with-constraint/)

## Problem

Change letters so the total cyclic distance is at most `k`, and get the smallest string.

## Example

```text
input:  "zbbz", 3
output: "aaaz"
```

## Approach

From the left, turn each letter into `a` if affordable; otherwise spend what is left lowering it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
