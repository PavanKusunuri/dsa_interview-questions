# Next Greater Element I

**Difficulty:** Easy · **Source:** [LeetCode 496](https://leetcode.com/problems/next-greater-element-i/)

## Problem

For each value of `nums1`, find the first larger value to its right in `nums2`, or -1.

## Example

```text
input:  [4, 1, 2], [1, 3, 4, 2]
output: [-1, 3, -1]
```

## Approach

A **decreasing stack** over `nums2`: each new value is the answer for every smaller one it pops.

## Complexity

- Time: O(n + m)
- Space: O(m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
