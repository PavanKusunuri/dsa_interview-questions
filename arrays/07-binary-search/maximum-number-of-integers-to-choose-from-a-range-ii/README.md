# Maximum Number of Integers to Choose From a Range II

**Difficulty:** Medium · **Source:** [LeetCode 2557](https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Choose distinct integers from `1..n`, none banned, with sum at most `max_sum`. Return the most you can choose.

## Example

```text
input:  [1, 4, 6], 6, 4
output: 1
```

## Approach

Take the smallest allowed numbers; each **gap between banned values** is handled by a binary search.

## Complexity

- Time: O(b log b + b log n)
- Space: O(b)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
