# Count Shadow Pairs I

**Difficulty:** Medium · **Source:** [LeetCode 4054](https://leetcode.com/problems/count-shadow-pairs-i/)

## Problem

Count increasing pairs with nothing smaller than the first in between.

## Example

```text
input:  [3, 1, 4, 1, 5]
output: 3
```

## Approach

A **non-decreasing stack** holds the possible first elements; binary search those below the current value.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
