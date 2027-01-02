# Minimum Number of Operations to Make All Array Elements Equal to 1

**Difficulty:** Medium · **Source:** [LeetCode 2654](https://leetcode.com/problems/minimum-number-of-operations-to-make-all-array-elements-equal-to-1/)

## Problem

Fewest neighbour-gcd operations to turn every element into 1.

## Example

```text
input:  [2, 6, 3, 4]
output: 4
```

## Approach

With a 1 present, spread it; otherwise first build one from the **shortest subarray with gcd 1**.

## Complexity

- Time: O(n^2 log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
