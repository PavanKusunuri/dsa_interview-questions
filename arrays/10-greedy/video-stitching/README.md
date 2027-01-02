# Video Stitching

**Difficulty:** Medium · **Source:** [LeetCode 1024](https://leetcode.com/problems/video-stitching/)

## Problem

Fewest clips needed to cover `[0, time]`.

## Example

```text
input:  [[0, 2], [4, 6], [8, 10], [1, 9], [1, 5], [5, 9]], 10
output: 3
```

## Approach

This is **Jump Game**: from the covered point, pick the clip starting inside it that reaches farthest.

## Complexity

- Time: O(n + time)
- Space: O(time)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
