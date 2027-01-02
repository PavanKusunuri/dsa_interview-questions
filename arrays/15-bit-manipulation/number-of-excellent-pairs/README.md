# Number of Excellent Pairs

**Difficulty:** Hard · **Source:** [LeetCode 2354](https://leetcode.com/problems/number-of-excellent-pairs/)

## Problem

Count pairs whose set-bit counts add up to at least `k`.

## Example

```text
input:  [1, 2, 3, 1], 3
output: 5
```

## Approach

`bits(a|b) + bits(a&b) = bits(a) + bits(b)`, so **bucket distinct values by bit count**.

## Complexity

- Time: O(n + 30^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
