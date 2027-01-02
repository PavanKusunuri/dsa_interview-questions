# Squirrel Simulation

**Difficulty:** Medium · **Source:** [LeetCode 573](https://leetcode.com/problems/squirrel-simulation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A squirrel must carry every nut to the tree, one at a time, on a grid. Return the minimum distance.

## Example

```text
input:  5, 7, [2, 2], [4, 4], [[3, 0], [2, 5]]
output: 12
```

## Approach

Every nut costs a round trip from the tree, except the first: pick the nut that **saves the most** by starting at the squirrel.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
