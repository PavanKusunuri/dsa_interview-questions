# Distinct Numbers in Each Subarray

**Difficulty:** Medium · **Source:** [LeetCode 1852](https://leetcode.com/problems/distinct-numbers-in-each-subarray/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the number of distinct values in every window of size `k`.

## Example

```text
input:  [1, 2, 3, 2, 2, 1, 3], 3
output: [3, 2, 2, 2, 3]
```

## Approach

Slide a **count map**, removing values that reach zero.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
