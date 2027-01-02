# Rotations with K Equal Neighbour Pairs

**Difficulty:** Easy · **Source:** [LeetCode 4043](https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/)

## Problem

Count the cyclic rotations that have exactly `k` equal adjacent pairs.

## Example

```text
input:  "aab", 1
output: 2
```

## Approach

Count equal pairs **around the circle**. A rotation loses only the one pair that gets cut apart.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
