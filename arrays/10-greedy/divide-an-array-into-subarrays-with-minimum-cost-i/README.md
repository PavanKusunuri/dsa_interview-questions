# Divide an Array Into Subarrays With Minimum Cost I

**Difficulty:** Easy · **Source:** [LeetCode 3010](https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-i/)

## Problem

Smallest total of first elements when cutting into three subarrays (small input).

## Example

```text
input:  [1, 2, 3, 12]
output: 6
```

## Approach

The first element is fixed; take the **two smallest** of the rest.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
