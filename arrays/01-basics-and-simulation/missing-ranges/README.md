# Missing Ranges

**Difficulty:** Easy · **Source:** [LeetCode 163](https://leetcode.com/problems/missing-ranges/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given a sorted array of distinct integers within `[lower, upper]`, return the smallest sorted list of ranges `[start, end]` covering exactly the missing numbers.

## Example

```text
input:  [0, 1, 3, 50, 75], 0, 99
output: [[2, 2], [4, 49], [51, 74], [76, 99]]
```

## Approach

Walk the array with the **next expected value**; any jump past it is a missing range.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
