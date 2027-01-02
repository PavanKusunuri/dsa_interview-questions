# Final Array State After K Multiplication Operations II

**Difficulty:** Hard · **Source:** [LeetCode 3266](https://leetcode.com/problems/final-array-state-after-k-multiplication-operations-ii/)

## Problem

Multiply the first minimum by a factor, up to `10^9` times.

## Example

```text
input:  [2, 1, 3, 5, 6], 5, 2
output: [8, 4, 6, 5, 6]
```

## Approach

Simulate until all values are **within one factor**, then the rest rotates evenly: use fast exponentiation.

## Complexity

- Time: O(n log(max) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
