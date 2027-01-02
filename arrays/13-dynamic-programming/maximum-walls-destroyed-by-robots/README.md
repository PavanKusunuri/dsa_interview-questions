# Maximum Walls Destroyed by Robots

**Difficulty:** Hard · **Source:** [LeetCode 3661](https://leetcode.com/problems/maximum-walls-destroyed-by-robots/)

## Problem

Most walls destroyed when each robot shoots one way.

## Example

```text
input:  [4], [3], [1, 10]
output: 1
```

## Approach

Sort robots; DP on the **previous robot's direction**, counting the walls in each gap once.

## Complexity

- Time: O((n + w) log(n + w))
- Space: O(n + w)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
