# Count Paths With the Given XOR Value

**Difficulty:** Medium · **Source:** [LeetCode 3393](https://leetcode.com/problems/count-paths-with-the-given-xor-value/)

## Problem

Count right/down paths whose XOR equals `k`.

## Example

```text
input:  [[2, 1, 5], [7, 10, 0], [12, 6, 4]], 11
output: 3
```

## Approach

DP over cells and **the 16 possible XOR values**.

## Complexity

- Time: O(16 mn)
- Space: O(16 n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
