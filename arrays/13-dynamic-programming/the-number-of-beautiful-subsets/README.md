# The Number of Beautiful Subsets

**Difficulty:** Medium · **Source:** [LeetCode 2597](https://leetcode.com/problems/the-number-of-beautiful-subsets/)

## Problem

Count non-empty subsets with no two values differing by exactly `k`.

## Example

```text
input:  [2, 4, 6], 2
output: 4
```

## Approach

Values split into **independent chains by remainder mod `k`**; each chain is a house-robber count.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
