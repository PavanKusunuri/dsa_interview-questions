# Rotate Function

**Difficulty:** Medium · **Source:** [LeetCode 396](https://leetcode.com/problems/rotate-function/)

## Problem

Largest value of `sum(i * a[i])` over all rotations.

## Example

```text
input:  [4, 3, 2, 6]
output: 26
```

## Approach

Each rotation changes the total by **the array sum minus `n` times the element that wraps around**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
