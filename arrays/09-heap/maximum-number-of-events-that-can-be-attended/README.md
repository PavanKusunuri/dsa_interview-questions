# Maximum Number of Events That Can Be Attended

**Difficulty:** Medium · **Source:** [LeetCode 1353](https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/)

## Problem

Attend as many events as possible, one per day.

## Example

```text
input:  [[1, 2], [2, 3], [3, 4]]
output: 3
```

## Approach

Each day, attend the open event that **ends soonest**, kept in a min-heap.

## Complexity

- Time: O(n log n + days)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
