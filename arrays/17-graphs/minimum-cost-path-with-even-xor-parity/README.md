# Minimum Cost Path With Even XOR Parity

**Difficulty:** Hard · **Source:** [LeetCode 4100](https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/)

## Problem

Cheapest tree path whose value XOR has an even number of bits.

## Example

```text
input:  [[0, 1, 4], [0, 2, 6], [0, 3, 3], [3, 4, 5]], [3, 1, 7, 1, 3]
output: 7
```

## Approach

Only two shapes matter: an **edge between two even nodes**, or the closest pair of odd nodes.

## Complexity

- Time: O(n log V)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
