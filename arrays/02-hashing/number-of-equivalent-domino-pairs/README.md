# Number of Equivalent Domino Pairs

**Difficulty:** Easy · **Source:** [LeetCode 1128](https://leetcode.com/problems/number-of-equivalent-domino-pairs/)

## Problem

Count pairs of dominoes that match, allowing rotation.

## Example

```text
input:  [[1, 2], [2, 1], [3, 4], [5, 6]]
output: 1
```

## Approach

Normalise each to **(small, large)** and count earlier matches.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
