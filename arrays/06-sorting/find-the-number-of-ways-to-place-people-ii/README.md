# Find the Number of Ways to Place People II

**Difficulty:** Hard · **Source:** [LeetCode 3027](https://leetcode.com/problems/find-the-number-of-ways-to-place-people-ii/)

## Problem

Pairs where one point is upper-left of another with an otherwise empty rectangle (large input).

## Example

```text
input:  [[1, 1], [2, 2], [3, 3]]
output: 0
```

## Approach

Sort by `x` ascending, `y` descending and track the **highest `y` already seen** at or below the start.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
