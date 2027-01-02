# Minimum Cost to Hire K Workers

**Difficulty:** Hard · **Source:** [LeetCode 857](https://leetcode.com/problems/minimum-cost-to-hire-k-workers/)

## Problem

Cheapest way to hire `k` workers when pay must be proportional to quality and meet each minimum.

## Example

```text
input:  [10, 20, 5], [70, 50, 30], 2
output: 105.0
```

## Approach

The group's rate is its **largest wage/quality ratio**. Sweep by ratio, keeping the `k` smallest qualities in a max-heap.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
