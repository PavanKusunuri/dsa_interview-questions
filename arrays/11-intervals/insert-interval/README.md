# Insert Interval

**Difficulty:** Medium · **Source:** [LeetCode 57](https://leetcode.com/problems/insert-interval/)

## Problem

Insert an interval into a sorted, non-overlapping list, merging where needed.

## Example

```text
input:  [[1, 3], [6, 9]], [2, 5]
output: [[1, 5], [6, 9]]
```

## Approach

Copy the intervals that end **before** it, absorb all that touch it, then copy the rest.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
