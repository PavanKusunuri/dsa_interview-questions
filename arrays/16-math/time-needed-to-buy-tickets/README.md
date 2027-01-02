# Time Needed to Buy Tickets

**Difficulty:** Easy · **Source:** [LeetCode 2073](https://leetcode.com/problems/time-needed-to-buy-tickets/)

## Problem

Seconds until the person at position `k` has bought all their tickets.

## Example

```text
input:  [2, 3, 2], 2
output: 6
```

## Approach

People up to `k` buy at most `t[k]` times; those behind at most **`t[k] - 1`**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
