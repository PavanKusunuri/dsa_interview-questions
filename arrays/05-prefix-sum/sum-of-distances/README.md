# Sum of Distances

**Difficulty:** Medium · **Source:** [LeetCode 2615](https://leetcode.com/problems/sum-of-distances/)

## Problem

For each element, the total index distance to all equal elements.

## Example

```text
input:  [1, 3, 1, 1, 2]
output: [5, 0, 3, 4, 0]
```

## Approach

Group the indices and keep a **running left sum** to get both sides in O(1).

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
