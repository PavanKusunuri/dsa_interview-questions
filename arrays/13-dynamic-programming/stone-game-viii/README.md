# Stone Game VIII

**Difficulty:** Hard · **Source:** [LeetCode 1872](https://leetcode.com/problems/stone-game-viii/)

## Problem

Players repeatedly merge a prefix of stones and score its sum. Best score difference.

## Example

```text
input:  [-1, 2, -3, 4, -5]
output: 5
```

## Approach

Choosing how far to take is choosing a prefix sum: DP from the right with **`best = max(best, prefix[i] - best)`**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
