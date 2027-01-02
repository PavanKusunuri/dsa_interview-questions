# Maximum Number of Eaten Apples

**Difficulty:** Medium · **Source:** [LeetCode 1705](https://leetcode.com/problems/maximum-number-of-eaten-apples/)

## Problem

Most apples that can be eaten, one per day, before they rot.

## Example

```text
input:  [1, 2, 3, 5, 2], [3, 2, 1, 4, 2]
output: 7
```

## Approach

Always eat from the batch that **rots soonest**, kept in a min-heap.

## Complexity

- Time: O((n + d) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
