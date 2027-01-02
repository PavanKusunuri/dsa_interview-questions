# Properties Graph

**Difficulty:** Medium · **Source:** [LeetCode 3493](https://leetcode.com/problems/properties-graph/)

## Problem

Components when rows sharing at least `k` distinct values are connected.

## Example

```text
input:  [[1, 2], [1, 1], [3, 4], [4, 5], [5, 6], [7, 7]], 1
output: 3
```

## Approach

Turn each row into a set and **DFS** over pairs with a large enough intersection.

## Complexity

- Time: O(n^2 m)
- Space: O(nm)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
