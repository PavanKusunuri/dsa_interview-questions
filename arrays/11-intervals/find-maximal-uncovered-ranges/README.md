# Find Maximal Uncovered Ranges

**Difficulty:** Medium · **Source:** [LeetCode 2655](https://leetcode.com/problems/find-maximal-uncovered-ranges/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given covered ranges within `[0, n - 1]`, return the maximal uncovered ranges.

## Example

```text
input:  10, [[3, 5], [7, 8]]
output: [[0, 2], [6, 6], [9, 9]]
```

## Approach

**Sort by start** and emit the gap before each range.

## Complexity

- Time: O(m log m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
