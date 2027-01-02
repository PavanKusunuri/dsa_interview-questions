# Minimum Division Operations to Make Array Non Decreasing

**Difficulty:** Medium · **Source:** [LeetCode 3326](https://leetcode.com/problems/minimum-division-operations-to-make-array-non-decreasing/)

## Problem

Fewest divisions by the greatest proper divisor to make the array non-decreasing.

## Example

```text
input:  [25, 7]
output: 1
```

## Approach

One operation turns a number into its **smallest prime factor**; apply it from the right only when needed.

## Complexity

- Time: O(V log log V + n)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
