# Number of Distinct Islands

**Difficulty:** Medium · **Source:** [LeetCode 694](https://leetcode.com/problems/number-of-distinct-islands/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count islands of distinct shape, where shapes match only by translation.

## Example

```text
input:  [[1, 1, 0, 0, 0], [1, 1, 0, 0, 0], [0, 0, 0, 1, 1], [0, 0, 0, 1, 1]]
output: 1
```

## Approach

Record each island's cells **relative to its first cell**.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
