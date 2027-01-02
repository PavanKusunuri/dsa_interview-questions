# Cherry Pickup

**Difficulty:** Hard · **Source:** [LeetCode 741](https://leetcode.com/problems/cherry-pickup/)

## Problem

Most cherries collected on a trip to the far corner and back.

## Example

```text
input:  [[0, 1, -1], [1, 0, -1], [1, 1, 1]]
output: 5
```

## Approach

The two legs equal **two walkers moving together**; after `t` steps their rows determine their columns, and a shared cell counts once.

## Complexity

- Time: O(n^3)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
