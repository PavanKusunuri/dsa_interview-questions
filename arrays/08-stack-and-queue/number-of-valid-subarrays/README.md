# Number of Valid Subarrays

**Difficulty:** Hard · **Source:** [LeetCode 1063](https://leetcode.com/problems/number-of-valid-subarrays/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count subarrays whose leftmost element is not larger than any other element in it.

## Example

```text
input:  [1, 4, 2, 5, 3]
output: 11
```

## Approach

A **non-decreasing stack** holds the starts still valid at each end.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
