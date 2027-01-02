# The k Strongest Values in an Array

**Difficulty:** Medium · **Source:** [LeetCode 1471](https://leetcode.com/problems/the-k-strongest-values-in-an-array/)

## Problem

The `k` values farthest from the array's centre, larger values winning ties.

## Example

```text
input:  [1, 2, 3, 4, 5], 2
output: [5, 1]
```

## Approach

Sort by **(distance from the centre, value)** and take the top `k`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
