# As Far from Land as Possible

**Difficulty:** Medium · **Source:** [LeetCode 1162](https://leetcode.com/problems/as-far-from-land-as-possible/)

## Problem

The largest distance from any water cell to its nearest land, or -1.

## Example

```text
input:  [[1, 0, 1], [0, 0, 0], [1, 0, 1]]
output: 2
```

## Approach

**Multi-source BFS** from all land; the last layer reached is the answer.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
