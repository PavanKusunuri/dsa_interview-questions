# Minimum Operations to Make All Array Elements Equal

**Difficulty:** Medium · **Source:** [LeetCode 2602](https://leetcode.com/problems/minimum-operations-to-make-all-array-elements-equal/)

## Problem

For each query, the total steps to move every element to that value.

## Example

```text
input:  [3, 1, 6, 8], [1, 5]
output: [14, 10]
```

## Approach

Sort and take **prefix sums**; binary search splits elements below and above the query.

## Complexity

- Time: O((n + m) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
