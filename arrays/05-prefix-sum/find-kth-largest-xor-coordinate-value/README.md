# Find Kth Largest XOR Coordinate Value

**Difficulty:** Medium · **Source:** [LeetCode 1738](https://leetcode.com/problems/find-kth-largest-xor-coordinate-value/)

## Problem

The `k`-th largest value of all top-left corner XORs.

## Example

```text
input:  [[5, 2], [1, 6]], 1
output: 7
```

## Approach

Build **2D prefix XORs** and sort them.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
