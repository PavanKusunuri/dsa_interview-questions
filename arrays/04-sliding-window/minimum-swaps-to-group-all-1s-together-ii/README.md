# Minimum Swaps to Group All 1's Together II

**Difficulty:** Medium · **Source:** [LeetCode 2134](https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/)

## Problem

Fewest swaps to bring all ones together in a circular array.

## Example

```text
input:  [0, 1, 0, 1, 1, 0, 0]
output: 1
```

## Approach

Slide a window of size **count of ones** around the circle and keep the fullest one.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
