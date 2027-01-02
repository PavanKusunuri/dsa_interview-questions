# Beautiful Arrangement II

**Difficulty:** Medium · **Source:** [LeetCode 667](https://leetcode.com/problems/beautiful-arrangement-ii/)

## Problem

Arrange `1..n` so that adjacent differences take exactly `k` distinct values.

## Example

```text
input:  3, 1
output: [1, 2, 3]
```

## Approach

**Zig-zag between low and high** for the first `k + 1` numbers, giving differences `k, k-1, ..., 1`, then continue upward.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
