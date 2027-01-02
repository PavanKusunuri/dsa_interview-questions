# Maximize the Minimum Powered City

**Difficulty:** Hard · **Source:** [LeetCode 2528](https://leetcode.com/problems/maximize-the-minimum-powered-city/)

## Problem

Raise the weakest city's power as high as possible with `k` new stations.

## Example

```text
input:  [1, 2, 4, 5, 0], 1, 2
output: 5
```

## Approach

**Binary search the minimum**; sweep left to right and place missing stations as far right as still helps.

## Complexity

- Time: O(n log range)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
