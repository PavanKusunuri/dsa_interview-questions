# Bus Routes

**Difficulty:** Hard · **Source:** [LeetCode 815](https://leetcode.com/problems/bus-routes/)

## Problem

Fewest buses needed to get from `source` to `target`, or -1.

## Example

```text
input:  [[1, 2, 7], [3, 6, 7]], 1, 6
output: 2
```

## Approach

**BFS where each bus route is boarded once**; map every stop to the routes through it.

## Complexity

- Time: O(total stops)
- Space: O(total stops)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
