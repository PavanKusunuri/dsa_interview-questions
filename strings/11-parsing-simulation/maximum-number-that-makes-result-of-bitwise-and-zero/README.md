# Largest Start whose AND Reaches Zero

**Difficulty:** Medium · **Source:** [LeetCode 3125](https://leetcode.com/problems/maximum-number-that-makes-result-of-bitwise-and-zero/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find the largest `x <= n` with `x & (x+1) & ... & n == 0`.

## Example

```text
input:  7
output: 3
```

## Approach

The top bit survives unless the range crosses the highest power of two, so the answer is that power **minus 1**.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
