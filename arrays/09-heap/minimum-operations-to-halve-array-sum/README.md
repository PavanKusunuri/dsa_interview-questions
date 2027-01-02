# Minimum Operations to Halve Array Sum

**Difficulty:** Medium · **Source:** [LeetCode 2208](https://leetcode.com/problems/minimum-operations-to-halve-array-sum/)

## Problem

Fewest halvings needed to remove at least half of the total.

## Example

```text
input:  [5, 19, 8, 1]
output: 3
```

## Approach

Always halve the **current largest**, using a max-heap.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
