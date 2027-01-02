# Sliding Window Median

**Difficulty:** Hard · **Source:** [LeetCode 480](https://leetcode.com/problems/sliding-window-median/)

## Problem

Median of every sliding window of size `k`.

## Example

```text
input:  [1, 3, -1, -3, 5, 3, 6, 7], 3
output: [1.0, -1.0, -1.0, 3.0, 5.0, 6.0]
```

## Approach

Keep the window as a **sorted list**, inserting the new value and removing the old by binary search. Two heaps with lazy deletion give a better bound.

## Complexity

- Time: O(n k) worst case
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
