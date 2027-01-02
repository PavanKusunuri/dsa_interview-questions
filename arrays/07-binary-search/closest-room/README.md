# Closest Room

**Difficulty:** Hard · **Source:** [LeetCode 1847](https://leetcode.com/problems/closest-room/)

## Problem

For each query, the room closest to the preferred id among those large enough.

## Example

```text
input:  [[2, 2], [1, 2], [3, 2]], [[3, 1], [3, 3], [5, 2]]
output: [3, -1, 3]
```

## Approach

Answer queries **from the largest size down**, inserting qualifying rooms into a sorted list of ids.

## Complexity

- Time: O((n + k) log n) plus list inserts
- Space: O(n + k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
