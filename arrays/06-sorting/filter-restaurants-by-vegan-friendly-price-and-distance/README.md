# Filter Restaurants by Vegan-Friendly, Price and Distance

**Difficulty:** Medium · **Source:** [LeetCode 1333](https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/)

## Problem

Filter restaurants and list ids by rating, then id, both descending.

## Example

```text
input:  [[1, 4, 1, 40, 10], [2, 8, 0, 50, 5], [3, 8, 1, 30, 4], [4, 10, 0, 10, 3], [5, 1, 1, 15, 1]], 1, 50, 10
output: [3, 1, 5]
```

## Approach

**Filter, then sort** by the pair (rating, id).

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
