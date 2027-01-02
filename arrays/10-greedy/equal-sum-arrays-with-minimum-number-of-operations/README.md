# Equal Sum Arrays With Minimum Number of Operations

**Difficulty:** Medium · **Source:** [LeetCode 1775](https://leetcode.com/problems/equal-sum-arrays-with-minimum-number-of-operations/)

## Problem

Fewest dice to change so that the two arrays have equal sums.

## Example

```text
input:  [1, 2, 3, 4, 5, 6], [1, 1, 2, 2, 2, 2]
output: 3
```

## Approach

Each die can close the gap by a certain amount; **use the biggest gains first**.

## Complexity

- Time: O(n + m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
