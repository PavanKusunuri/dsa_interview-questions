# Shortest Subarray with Sum at Least K

**Difficulty:** Hard · **Source:** [LeetCode 862](https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/)

## Problem

Shortest subarray with sum at least `k`, where values may be negative.

## Example

```text
input:  [1], 1
output: 1
```

## Approach

Over prefix sums keep an **increasing deque**: pop starts that already satisfy `k`, and drop starts that are no smaller than the new prefix.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
