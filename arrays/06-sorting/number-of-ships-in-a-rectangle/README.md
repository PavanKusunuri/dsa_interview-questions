# Number of Ships in a Rectangle

**Difficulty:** Hard · **Source:** [LeetCode 1274](https://leetcode.com/problems/number-of-ships-in-a-rectangle/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count ships in a rectangle using only `sea.has_ships(top_right, bottom_left)` (there are at most 10 ships).

## Example

```text
input:  [[1, 1], [2, 2], [3, 3], [5, 5]], [4, 4], [0, 0]
output: 3
```

## Approach

**Quadtree search**: split a rectangle into four only while it still contains a ship.

## Complexity

- Time: O(s log(area))
- Space: O(log(area))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
