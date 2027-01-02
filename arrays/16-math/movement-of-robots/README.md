# Movement of Robots

**Difficulty:** Medium · **Source:** [LeetCode 2731](https://leetcode.com/problems/movement-of-robots/)

## Problem

Sum of pairwise distances between bouncing robots after `d` seconds.

## Example

```text
input:  [-2, 0, 2], "RLL", 3
output: 8
```

## Approach

Collisions just **swap identities**, so move every robot freely, sort, and use prefix sums.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
