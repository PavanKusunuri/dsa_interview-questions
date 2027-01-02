# Maximize Subarrays After Removing One Conflicting Pair

**Difficulty:** Hard · **Source:** [LeetCode 3480](https://leetcode.com/problems/maximize-subarrays-after-removing-one-conflicting-pair/)

## Problem

Most conflict-free subarrays after deleting one conflicting pair.

## Example

```text
input:  4, [[2, 3], [1, 4]]
output: 9
```

## Approach

Sweep left ends tracking the **two largest blocking starts**; credit the gain to the pair holding the largest.

## Complexity

- Time: O(n + p)
- Space: O(n + p)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
