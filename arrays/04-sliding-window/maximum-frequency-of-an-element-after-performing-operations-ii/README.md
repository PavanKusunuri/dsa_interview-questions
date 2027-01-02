# Maximum Frequency of an Element After Performing Operations II

**Difficulty:** Hard · **Source:** [LeetCode 3347](https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-ii/)

## Problem

Highest frequency after adjusting some elements by at most `k` (large values).

## Example

```text
input:  [1, 4, 5], 1, 2
output: 2
```

## Approach

The target is either an **existing value** or any point covered by a window of width `2k`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
