# Sum of Consecutive Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 3299](https://leetcode.com/problems/sum-of-consecutive-subsequences/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A subsequence is consecutive if it steps by `+1` throughout or `-1` throughout. Return the sum of all consecutive subsequence sums, modulo `10^9 + 7`.

## Example

```text
input:  [1, 2]
output: 6
```

## Approach

For each value keep the **count and total of subsequences ending in it**, once per direction.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
