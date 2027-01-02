# Minimum Difference Between Largest and Smallest Value in Three Moves

**Difficulty:** Medium · **Source:** [LeetCode 1509](https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/)

## Problem

Smallest spread after changing at most three elements.

## Example

```text
input:  [5, 3, 2, 4]
output: 0
```

## Approach

Changing means **dropping three values from the ends** of the sorted array: try all four splits.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
