# Maximum Number of Robots Within Budget

**Difficulty:** Hard · **Source:** [LeetCode 2398](https://leetcode.com/problems/maximum-number-of-robots-within-budget/)

## Problem

Longest run of robots that fits within the budget.

## Example

```text
input:  [3, 6, 1, 3, 4], [2, 1, 3, 4, 5], 25
output: 3
```

## Approach

**Sliding window** with a monotonic deque for the maximum charge time.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
