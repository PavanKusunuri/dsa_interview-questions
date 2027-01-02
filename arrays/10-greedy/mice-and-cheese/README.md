# Mice and Cheese

**Difficulty:** Medium · **Source:** [LeetCode 2611](https://leetcode.com/problems/mice-and-cheese/)

## Problem

Best total when the first mouse must eat exactly `k` cheeses.

## Example

```text
input:  [1, 1, 3, 4], [4, 4, 1, 1], 2
output: 15
```

## Approach

Give everything to the second mouse, then move the **`k` largest gains** to the first.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
