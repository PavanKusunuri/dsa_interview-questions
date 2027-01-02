# Lucky Numbers in a Matrix

**Difficulty:** Easy · **Source:** [LeetCode 1380](https://leetcode.com/problems/lucky-numbers-in-a-matrix/)

## Problem

Find elements that are the smallest in their row and largest in their column.

## Example

```text
input:  [[3, 7, 8], [9, 11, 13], [15, 16, 17]]
output: [15]
```

## Approach

Intersect the set of **row minima** with the set of **column maxima**.

## Complexity

- Time: O(mn)
- Space: O(m + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
