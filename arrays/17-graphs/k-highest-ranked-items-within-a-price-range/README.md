# K Highest Ranked Items Within a Price Range

**Difficulty:** Medium · **Source:** [LeetCode 2146](https://leetcode.com/problems/k-highest-ranked-items-within-a-price-range/)

## Problem

The `k` best items in a shop map by distance, price and position.

## Example

```text
input:  [[1, 2, 0, 1], [1, 3, 0, 1], [0, 2, 5, 1]], [2, 5], [0, 0], 3
output: [[0, 1], [1, 1], [2, 1]]
```

## Approach

**BFS for distances**, then sort the items in the price range.

## Complexity

- Time: O(mn log(mn))
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
