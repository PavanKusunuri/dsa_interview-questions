# Avoid Flood in The City

**Difficulty:** Medium · **Source:** [LeetCode 1488](https://leetcode.com/problems/avoid-flood-in-the-city/)

## Problem

Choose which lake to dry on each rainless day so that no lake overflows.

## Example

```text
input:  [1, 2, 3, 4]
output: [-1, -1, -1, -1]
```

## Approach

When a full lake is about to get rain, use the **earliest dry day after its previous rain**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
