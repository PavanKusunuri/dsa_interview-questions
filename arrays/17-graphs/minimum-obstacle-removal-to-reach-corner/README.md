# Minimum Obstacle Removal to Reach Corner

**Difficulty:** Hard · **Source:** [LeetCode 2290](https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/)

## Problem

Fewest obstacles to remove to cross a grid.

## Example

```text
input:  [[0, 1, 1], [1, 1, 0], [1, 1, 0]]
output: 2
```

## Approach

**0-1 BFS**: free moves go to the front of the queue, removals to the back.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
