# Maximum Star Sum of a Graph

**Difficulty:** Medium · **Source:** [LeetCode 2497](https://leetcode.com/problems/maximum-star-sum-of-a-graph/)

## Problem

Best sum of a centre node with at most `k` of its neighbours.

## Example

```text
input:  [1, 2, 3, 4, 10, -10, -20], [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [3, 6]], 2
output: 16
```

## Approach

For each centre add its **largest positive neighbours**.

## Complexity

- Time: O((n + e) log e)
- Space: O(n + e)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
