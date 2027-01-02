# Maximum Transactions Without Negative Balance

**Difficulty:** Medium · **Source:** [LeetCode 3711](https://leetcode.com/problems/maximum-transactions-without-negative-balance/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Apply transactions in order, skipping any you like, so the balance never goes negative. Return the most you can apply.

## Example

```text
input:  [2, -5, 3, -1, -2]
output: 4
```

## Approach

Take everything; whenever the balance goes negative, **undo the largest withdrawal**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
