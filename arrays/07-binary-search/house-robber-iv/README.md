# House Robber IV

**Difficulty:** Medium · **Source:** [LeetCode 2560](https://leetcode.com/problems/house-robber-iv/)

## Problem

Smallest possible largest haul when robbing at least `k` non-adjacent houses.

## Example

```text
input:  [2, 3, 5, 9], 2
output: 5
```

## Approach

**Binary search the capability** and greedily count the houses that can be robbed.

## Complexity

- Time: O(n log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
