# Maximum Number of Darts Inside of a Circular Dartboard

**Difficulty:** Hard · **Source:** [LeetCode 1453](https://leetcode.com/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/)

## Problem

Most darts coverable by a circle of radius `r`.

## Example

```text
input:  [[-2, 0], [2, 0], [0, 2], [0, -2]], 2
output: 4
```

## Approach

An optimal circle can be moved until **two darts lie on its edge**: try both circles through each pair.

## Complexity

- Time: O(n^3)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
