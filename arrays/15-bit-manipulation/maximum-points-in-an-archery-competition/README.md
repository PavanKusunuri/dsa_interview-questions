# Maximum Points in an Archery Competition

**Difficulty:** Medium · **Source:** [LeetCode 2212](https://leetcode.com/problems/maximum-points-in-an-archery-competition/)

## Problem

Place your arrows on a target to score the most against a known opponent.

## Example

```text
input:  9, [1, 1, 0, 1, 0, 0, 2, 1, 0, 1, 2, 0]
output: [0, 0, 0, 0, 1, 1, 0, 0, 1, 2, 3, 1]
```

## Approach

**Try every set of sections to win**, each costing one more arrow than the opponent used; spare arrows go on section 0.

## Complexity

- Time: O(12 * 2^12)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
