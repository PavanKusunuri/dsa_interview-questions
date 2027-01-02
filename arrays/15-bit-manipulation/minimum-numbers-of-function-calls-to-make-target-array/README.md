# Minimum Numbers of Function Calls to Make Target Array

**Difficulty:** Medium · **Source:** [LeetCode 1558](https://leetcode.com/problems/minimum-numbers-of-function-calls-to-make-target-array/)

## Problem

Fewest operations (add one to an element, or double all) to build the array.

## Example

```text
input:  [1, 5]
output: 5
```

## Approach

Each 1 bit needs its own increment; doublings are **shared**, as many as the longest number needs.

## Complexity

- Time: O(n log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
