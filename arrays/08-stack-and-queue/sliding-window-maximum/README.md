# Sliding Window Maximum

**Difficulty:** Hard · **Source:** [LeetCode 239](https://leetcode.com/problems/sliding-window-maximum/)

## Problem

Maximum of every window of size `k`.

## Example

```text
input:  [1, 3, -1, -3, 5, 3, 6, 7], 3
output: [3, 3, 5, 5, 6, 7]
```

## Approach

A **decreasing deque** of indices: drop smaller values from the back and expired indices from the front.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
