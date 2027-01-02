# Minimum Operations to Make Binary Array Elements Equal to One II

**Difficulty:** Medium · **Source:** [LeetCode 3192](https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-ii/)

## Problem

Fewest suffix flips to get all ones.

## Example

```text
input:  [0, 1, 1, 0, 1]
output: 4
```

## Approach

Track the **parity of flips so far**; flip whenever the current bit reads as zero.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
