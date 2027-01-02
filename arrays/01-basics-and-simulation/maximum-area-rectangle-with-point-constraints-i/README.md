# Maximum Area Rectangle With Point Constraints I

**Difficulty:** Medium · **Source:** [LeetCode 3380](https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-i/)

## Problem

Largest empty axis-parallel rectangle with corners among a few points.

## Example

```text
input:  [[1, 1], [1, 3], [3, 1], [3, 3]]
output: 4
```

## Approach

Try **every pair as a diagonal** and check that exactly four points touch the rectangle.

## Complexity

- Time: O(n^3)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
