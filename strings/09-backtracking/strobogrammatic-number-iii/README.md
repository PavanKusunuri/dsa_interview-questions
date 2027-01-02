# Count Upside-Down Numbers in a Range

**Difficulty:** Hard · **Source:** [LeetCode 248](https://leetcode.com/problems/strobogrammatic-number-iii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count numbers between `low` and `high` that read the same after a 180 degree turn.

## Example

```text
input:  "50", "100"
output: 3
```

## Approach

Generate all such numbers for **every length** from `len(low)` to `len(high)` and keep the ones inside the bounds. Equal-length digit strings compare correctly as text.

## Complexity

- Time: O(len * 5^(len/2))
- Space: O(len * 5^(len/2))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
