# Number of Islands II

**Difficulty:** Hard · **Source:** [LeetCode 305](https://leetcode.com/problems/number-of-islands-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

An `m x n` sea gains land one cell at a time. Return the number of islands after each addition.

## Example

```text
input:  3, 3, [[0, 0], [0, 1], [1, 2], [2, 1]]
output: [1, 1, 2, 3]
```

## Approach

**Union-find**: each new cell is an island, minus one for every distinct neighbour it joins.

## Complexity

- Time: O(mn + k)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
