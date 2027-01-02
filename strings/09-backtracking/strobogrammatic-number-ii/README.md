# All Upside-Down Numbers of Length N

**Difficulty:** Medium · **Source:** [LeetCode 247](https://leetcode.com/problems/strobogrammatic-number-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

List every `n`-digit number that reads the same after a 180 degree turn.

## Example

```text
input:  2
output: ["11", "69", "88", "96"]
```

## Approach

Build from the inside out: wrap a shorter answer in one of the pairs `00 11 69 88 96`, but never put `0` on the **outside**.

## Complexity

- Time: O(n * 5^(n/2))
- Space: O(n * 5^(n/2))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
