# Minimum Swaps To Make Sequences Increasing

**Difficulty:** Hard · **Source:** [LeetCode 801](https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/)

## Problem

Fewest index swaps that make both arrays strictly increasing.

## Example

```text
input:  [1, 3, 5, 4], [1, 2, 3, 7]
output: 1
```

## Approach

DP with two states per index, **swapped or kept**, allowing the transitions that keep both arrays increasing.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
