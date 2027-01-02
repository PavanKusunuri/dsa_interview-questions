# Count Number of Rectangles Containing Each Point

**Difficulty:** Medium · **Source:** [LeetCode 2250](https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/)

## Problem

For each point, how many rectangles anchored at the origin contain it.

## Example

```text
input:  [[1, 2], [2, 3], [2, 5]], [[2, 1], [1, 4]]
output: [2, 1]
```

## Approach

Heights are at most 100: keep **sorted lengths per height** and binary search each one.

## Complexity

- Time: O(n log n + p * 100 log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
