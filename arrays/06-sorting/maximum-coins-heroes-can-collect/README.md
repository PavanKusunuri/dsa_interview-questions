# Maximum Coins Heroes Can Collect

**Difficulty:** Medium · **Source:** [LeetCode 2838](https://leetcode.com/problems/maximum-coins-heroes-can-collect/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A hero takes the coins of every monster with power at most theirs (monsters are never used up between heroes). Return each hero's coins.

## Example

```text
input:  [1, 4, 2], [1, 1, 5, 2, 3], [2, 3, 4, 5, 6]
output: [5, 16, 10]
```

## Approach

**Sort monsters by power**, take prefix sums, and binary search each hero.

## Complexity

- Time: O((n + m) log m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
