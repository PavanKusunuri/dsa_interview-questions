# Minimum Time Takes to Reach Destination Without Drowning

**Difficulty:** Hard · **Source:** [LeetCode 2814](https://leetcode.com/problems/minimum-time-takes-to-reach-destination-without-drowning/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Reach `D` from `S`: floods (`*`) spread each second into empty cells, rocks are `X`, and you may not step onto a cell as it floods.

## Example

```text
input:  [["D", ".", "*"], [".", ".", "."], [".", "S", "."]]
output: 3
```

## Approach

**BFS the water first** to get flood times, then BFS yourself staying ahead of it.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
