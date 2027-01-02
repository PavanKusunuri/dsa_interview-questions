# Minimum Cost to Move Between Indices

**Difficulty:** Medium · **Source:** [LeetCode 3919](https://leetcode.com/problems/minimum-cost-to-move-between-indices/)

## Problem

Cheapest moves between indices when stepping to the closest neighbour costs 1.

## Example

```text
input:  [-5, -2, 3], [[0, 2], [2, 0], [1, 2]]
output: [6, 2, 5]
```

## Approach

Long jumps never help, so **prefix sums of single steps** in each direction answer every query.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
