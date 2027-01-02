# Intervals Between Identical Elements

**Difficulty:** Medium · **Source:** [LeetCode 2121](https://leetcode.com/problems/intervals-between-identical-elements/)

## Problem

Sum of distances from each index to all others with the same value.

## Example

```text
input:  [2, 1, 3, 1, 2, 3, 3]
output: [4, 2, 7, 2, 4, 4, 5]
```

## Approach

Group indices by value; a **running sum** gives the distances to the left and right.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
