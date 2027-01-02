# Unit Conversion II

**Difficulty:** Medium · **Source:** [LeetCode 3535](https://leetcode.com/problems/unit-conversion-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Units form a tree of conversions from unit 0. For each `[a, b]` return how many units of `b` equal one unit of `a`, as a fraction modulo `10^9 + 7`.

## Example

```text
input:  [[0, 1, 2], [0, 2, 6]], [[1, 2], [1, 0]]
output: [3, 500000004]
```

## Approach

Compute **every unit's factor from unit 0**, then divide using a modular inverse.

## Complexity

- Time: O(n + q log p)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
