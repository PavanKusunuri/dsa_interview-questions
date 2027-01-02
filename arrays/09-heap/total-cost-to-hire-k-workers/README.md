# Total Cost to Hire K Workers

**Difficulty:** Medium · **Source:** [LeetCode 2462](https://leetcode.com/problems/total-cost-to-hire-k-workers/)

## Problem

Total cost of hiring `k` workers, always the cheapest from either end.

## Example

```text
input:  [17, 12, 10, 2, 7, 2, 11, 20, 8], 3, 4
output: 11
```

## Approach

Keep **two min-heaps**, one for each end, refilled from the middle.

## Complexity

- Time: O((k + c) log c)
- Space: O(c)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
