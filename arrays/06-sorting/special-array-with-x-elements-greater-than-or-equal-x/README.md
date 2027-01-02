# Special Array With X Elements Greater Than or Equal X

**Difficulty:** Easy · **Source:** [LeetCode 1608](https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/)

## Problem

Find `x` such that exactly `x` values are at least `x`.

## Example

```text
input:  [3, 5]
output: 2
```

## Approach

Sort descending: `x` works when the `x`-th value is **at least `x`** and the next is smaller.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
