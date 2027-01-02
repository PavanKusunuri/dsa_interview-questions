# Count the Number of Infection Sequences

**Difficulty:** Hard · **Source:** [LeetCode 2954](https://leetcode.com/problems/count-the-number-of-infection-sequences/)

## Problem

Number of orders in which an infection can spread along a line.

## Example

```text
input:  5, [0, 4]
output: 4
```

## Approach

**Interleave the gaps** (a multinomial); each gap with sick people on both ends has `2^(g-1)` internal orders.

## Complexity

- Time: O(n + m log MOD)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
