# Range Addition

**Difficulty:** Medium · **Source:** [LeetCode 370](https://leetcode.com/problems/range-addition/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Start with `length` zeros; each update `[start, end, inc]` adds `inc` to that range. Return the final array.

## Example

```text
input:  5, [[1, 3, 2], [2, 4, 3], [0, 2, -2]]
output: [-2, 0, 3, 5, 3]
```

## Approach

A **difference array**: mark the start and one past the end, then take prefix sums.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
