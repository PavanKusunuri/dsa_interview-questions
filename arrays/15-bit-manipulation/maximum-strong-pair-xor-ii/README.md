# Maximum Strong Pair XOR II

**Difficulty:** Hard · **Source:** [LeetCode 2935](https://leetcode.com/problems/maximum-strong-pair-xor-ii/)

## Problem

Largest XOR of a strong pair, for large inputs.

## Example

```text
input:  [1, 2, 3, 4, 5]
output: 7
```

## Approach

Build the answer **bit by bit**; in sorted order remember the largest value for each prefix.

## Complexity

- Time: O(n log n + 20n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
