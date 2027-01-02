# Inverse Coin Change

**Difficulty:** Medium · **Source:** [LeetCode 3592](https://leetcode.com/problems/inverse-coin-change/)

## Problem

Recover the coin set from the number of ways to form each amount.

## Example

```text
input:  [0, 1, 0, 2, 0, 3, 0, 4, 0, 5]
output: [2, 4, 6]
```

## Approach

Rebuild the **coin-change table** in order: amount `i` is a coin exactly when one way is missing.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
