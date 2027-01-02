# Steps to Make Array Non-decreasing

**Difficulty:** Medium · **Source:** [LeetCode 2289](https://leetcode.com/problems/steps-to-make-array-non-decreasing/)

## Problem

Rounds until no element is smaller than its left neighbour.

## Example

```text
input:  [5, 3, 4, 4, 7, 3, 6, 11, 8, 5, 11]
output: 3
```

## Approach

A **stack** records when each element disappears: one round after the slowest element it had to wait for.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
