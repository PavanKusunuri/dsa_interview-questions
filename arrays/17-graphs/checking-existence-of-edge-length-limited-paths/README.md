# Checking Existence of Edge Length Limited Paths

**Difficulty:** Hard · **Source:** [LeetCode 1697](https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/)

## Problem

For each query, are two nodes connected using only edges shorter than a limit?

## Example

```text
input:  3, [[0, 1, 2], [1, 2, 4], [2, 0, 8], [1, 0, 16]], [[0, 1, 2], [0, 2, 5]]
output: [false, true]
```

## Approach

Answer queries **offline in order of limit**, adding edges to a union-find as the limit grows.

## Complexity

- Time: O((e + q) log(e + q))
- Space: O(n + q)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
