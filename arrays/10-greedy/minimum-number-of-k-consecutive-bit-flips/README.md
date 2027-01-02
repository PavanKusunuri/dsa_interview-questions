# Minimum Number of K Consecutive Bit Flips

**Difficulty:** Hard · **Source:** [LeetCode 995](https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/)

## Problem

Fewest flips of `k` consecutive bits to make all ones, or -1.

## Example

```text
input:  [0, 1, 0], 1
output: 2
```

## Approach

Flip at the **leftmost zero**; track how many active flips cover the current position.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
