# Most Beautiful Item for Each Query

**Difficulty:** Medium · **Source:** [LeetCode 2070](https://leetcode.com/problems/most-beautiful-item-for-each-query/)

## Problem

Best beauty among items within each budget.

## Example

```text
input:  [[1, 2], [3, 2], [2, 4], [5, 6], [3, 5]], [1, 2, 3, 4, 5, 6]
output: [2, 4, 5, 5, 6, 6]
```

## Approach

Sort by price with a **running maximum of beauty**, then binary search each query.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
