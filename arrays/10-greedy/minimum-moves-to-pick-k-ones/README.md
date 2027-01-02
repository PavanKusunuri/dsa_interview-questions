# Minimum Moves to Pick K Ones

**Difficulty:** Hard · **Source:** [LeetCode 3086](https://leetcode.com/problems/minimum-moves-to-pick-k-ones/)

## Problem

Fewest moves to pick up `k` ones, with a limited number of new ones you may create.

## Example

```text
input:  [1, 1, 0, 0, 0, 1, 1, 0, 0, 1], 3, 1
output: 3
```

## Approach

Take up to **three adjacent ones**, then created ones (2 moves each); if those run out, gather a window of ones around its median.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
