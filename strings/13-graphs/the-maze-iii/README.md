# Roll a Ball into the Hole

**Difficulty:** Hard · **Source:** [LeetCode 499](https://leetcode.com/problems/the-maze-iii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A ball rolls until it hits a wall or drops into the hole. Return the direction letters of the shortest route, smallest on ties, or `impossible`.

## Example

```text
input:  [[0, 0, 0, 0, 0], [1, 1, 0, 0, 1], [0, 0, 0, 0, 0], [0, 1, 0, 0, 1], [0, 1, 0, 0, 0]], [4, 3], [0, 1]
output: "lul"
```

## Approach

**Dijkstra** on stopping cells, ordered by `(distance, path)`, so the first time the hole is popped it is both shortest and smallest.

## Complexity

- Time: O(m n (m + n) log(m n))
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
