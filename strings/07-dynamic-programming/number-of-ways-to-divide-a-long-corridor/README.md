# Ways to Divide a Corridor

**Difficulty:** Hard · **Source:** [LeetCode 2147](https://leetcode.com/problems/number-of-ways-to-divide-a-long-corridor/)

## Problem

Add dividers so every section has exactly two seats `S`. Count the ways, modulo 1e9+7.

## Example

```text
input:  "SSPPSPS"
output: 3
```

## Approach

Seats pair up in order. Between two pairs the divider can go in any gap, so **multiply the gap sizes**. No seats or an odd number gives 0.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
