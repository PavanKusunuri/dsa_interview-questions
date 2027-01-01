# Swap Adjacent in LR String

**Difficulty:** Medium · **Source:** [LeetCode 777](https://leetcode.com/problems/swap-adjacent-in-lr-string/)

## Problem

Moves allowed: `XL` to `LX`, and `RX` to `XR`. Can `start` become `result`?

## Example

```text
input:  "RXXLRXRXL", "XRLXXRRLX"
output: true
```

## Approach

`L` only moves left, `R` only moves right, and they never pass each other. So after removing `X` the strings must match, and each `L` must not need to move right, nor each `R` left.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
