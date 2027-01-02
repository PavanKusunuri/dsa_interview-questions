# Non-decreasing Array

**Difficulty:** Medium · **Source:** [LeetCode 665](https://leetcode.com/problems/non-decreasing-array/)

## Problem

Can at most one change make the array non-decreasing?

## Example

```text
input:  [4, 2, 3]
output: true
```

## Approach

At the first drop, **lower the earlier value** if possible, otherwise raise the later one. A second drop fails.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
