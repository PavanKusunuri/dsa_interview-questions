# Semi-Ordered Permutation

**Difficulty:** Easy · **Source:** [LeetCode 2717](https://leetcode.com/problems/semi-ordered-permutation/)

## Problem

Fewest adjacent swaps to put 1 first and `n` last.

## Example

```text
input:  [2, 1, 4, 3]
output: 2
```

## Approach

Add the two distances, **minus one if they cross** each other.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
