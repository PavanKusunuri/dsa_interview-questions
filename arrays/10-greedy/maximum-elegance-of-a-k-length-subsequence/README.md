# Maximum Elegance of a K-Length Subsequence

**Difficulty:** Hard · **Source:** [LeetCode 2813](https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/)

## Problem

Best profit plus squared category count over exactly `k` items.

## Example

```text
input:  [[3, 2], [5, 1], [10, 1]], 2
output: 17
```

## Approach

Start with the top `k` profits, then **swap the cheapest duplicate** for an item of a new category.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
