# Find Polygon With the Largest Perimeter

**Difficulty:** Medium · **Source:** [LeetCode 2971](https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/)

## Problem

Largest polygon perimeter from some of the lengths.

## Example

```text
input:  [5, 5, 5]
output: 15
```

## Approach

Sort; the longest side `x` works if the **sum of all smaller ones exceeds it**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
