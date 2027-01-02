# Minimum Cost to Cut a Stick

**Difficulty:** Hard · **Source:** [LeetCode 1547](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/)

## Problem

Cheapest order to make all the cuts, where a cut costs the length of the piece.

## Example

```text
input:  7, [1, 3, 4, 5]
output: 16
```

## Approach

**Interval DP** over sorted cut points: choose which cut inside a piece is made first.

## Complexity

- Time: O(c^3)
- Space: O(c^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
