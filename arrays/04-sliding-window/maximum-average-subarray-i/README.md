# Maximum Average Subarray I

**Difficulty:** Easy · **Source:** [LeetCode 643](https://leetcode.com/problems/maximum-average-subarray-i/)

## Problem

Largest average of any `k` consecutive elements.

## Example

```text
input:  [1, 12, -5, -6, 50, 3], 4
output: 12.75
```

## Approach

**Slide a window sum**, adding the new element and removing the old one.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
