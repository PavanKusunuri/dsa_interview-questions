# Subsets

**Difficulty:** Medium · **Source:** [LeetCode 78](https://leetcode.com/problems/subsets/)

## Problem

All subsets of distinct numbers.

## Example

```text
input:  [1, 2, 3]
output: [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]
```

## Approach

For each number, **double the list**: every existing subset with and without it.

## Complexity

- Time: O(n * 2^n)
- Space: O(n * 2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
