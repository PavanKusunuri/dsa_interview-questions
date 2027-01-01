# Largest XOR after Rearranging Bits

**Difficulty:** Medium · **Source:** [LeetCode 3849](https://leetcode.com/problems/maximum-bitwise-xor-after-rearrangement/)

## Problem

Rearrange `t` to make `s XOR t` as large as possible.

## Example

```text
input:  "101", "011"
output: "110"
```

## Approach

From the most significant bit, use the **opposite** bit whenever one is left.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
