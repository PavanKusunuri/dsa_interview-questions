# Maximum Sum Score of Array

**Difficulty:** Medium · **Source:** [LeetCode 2219](https://leetcode.com/problems/maximum-sum-score-of-array/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

The score of index `i` is the larger of the sum of the first `i + 1` elements and the sum from `i` to the end. Return the maximum score.

## Example

```text
input:  [4, 3, -2, 5]
output: 10
```

## Approach

One pass keeping the **running prefix**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
