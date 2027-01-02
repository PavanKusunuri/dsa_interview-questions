# Minimum Average Difference

**Difficulty:** Medium · **Source:** [LeetCode 2256](https://leetcode.com/problems/minimum-average-difference/)

## Problem

Split point where the two sides' averages are closest.

## Example

```text
input:  [2, 5, 3, 9, 5, 3]
output: 3
```

## Approach

Keep a **running left sum**; the right sum follows from the total.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
