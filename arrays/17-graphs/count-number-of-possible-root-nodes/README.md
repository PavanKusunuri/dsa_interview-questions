# Count Number of Possible Root Nodes

**Difficulty:** Hard · **Source:** [LeetCode 2581](https://leetcode.com/problems/count-number-of-possible-root-nodes/)

## Problem

Count roots for which at least `k` parent guesses are correct.

## Example

```text
input:  [[0, 1], [1, 2], [1, 3], [4, 2]], [[1, 3], [0, 1], [1, 0], [2, 4]], 3
output: 3
```

## Approach

**Rerooting**: moving the root across an edge changes only that edge's guesses.

## Complexity

- Time: O(n + g)
- Space: O(n + g)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
