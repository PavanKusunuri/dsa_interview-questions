# Add Minimum Number of Rungs

**Difficulty:** Medium · **Source:** [LeetCode 1936](https://leetcode.com/problems/add-minimum-number-of-rungs/)

## Problem

Fewest rungs to add so no gap exceeds `dist`.

## Example

```text
input:  [1, 3, 5, 10], 2
output: 2
```

## Approach

A gap of `g` needs **`(g - 1) // dist`** extra rungs.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
