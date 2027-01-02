# Minimum Number of Removals to Make Mountain Array

**Difficulty:** Hard · **Source:** [LeetCode 1671](https://leetcode.com/problems/minimum-number-of-removals-to-make-mountain-array/)

## Problem

Fewest removals that leave a mountain shape.

## Example

```text
input:  [1, 3, 1]
output: 0
```

## Approach

For each peak combine the **longest increasing subsequence from the left and from the right**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
