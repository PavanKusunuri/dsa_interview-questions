# Pizza With 3n Slices

**Difficulty:** Hard · **Source:** [LeetCode 1388](https://leetcode.com/problems/pizza-with-3n-slices/)

## Problem

Take a third of a circular pizza's slices, never two adjacent, for the largest total.

## Example

```text
input:  [1, 2, 3, 4, 5, 6]
output: 10
```

## Approach

It is **House Robber with exactly `n` picks** on a circle: solve once without the first slice and once without the last.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
