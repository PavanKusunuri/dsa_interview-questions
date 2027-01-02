# Maximum Candies You Can Get from Boxes

**Difficulty:** Hard · **Source:** [LeetCode 1298](https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/)

## Problem

Collect candy from boxes, opening more as keys and boxes are found.

## Example

```text
input:  [1, 0, 1, 0], [7, 5, 4, 100], [[], [], [1], []], [[1, 2], [3], [], []], [0]
output: 16
```

## Approach

BFS over boxes that are **both owned and openable**; a box enters the queue when the second condition is met.

## Complexity

- Time: O(n + keys + boxes)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
