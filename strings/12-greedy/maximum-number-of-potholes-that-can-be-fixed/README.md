# Most Potholes Repaired on a Budget

**Difficulty:** Medium · **Source:** [LeetCode 3119](https://leetcode.com/problems/maximum-number-of-potholes-that-can-be-fixed/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Repairing `k` consecutive potholes costs `k + 1`. Fix as many as the budget allows.

## Example

```text
input:  "..", 5
output: 0
```

## Approach

The extra 1 is paid once per block, so take the **longest runs first**; a last partial block uses what remains.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
