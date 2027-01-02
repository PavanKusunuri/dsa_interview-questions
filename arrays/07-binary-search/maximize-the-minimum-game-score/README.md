# Maximize the Minimum Game Score

**Difficulty:** Hard · **Source:** [LeetCode 3449](https://leetcode.com/problems/maximize-the-minimum-game-score/)

## Problem

Largest possible minimum game score within `m` moves.

## Example

```text
input:  [2, 4], 3
output: 4
```

## Approach

**Binary search the score**; greedily bounce between each index and the next until it is satisfied.

## Complexity

- Time: O(n log(max * m))
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
