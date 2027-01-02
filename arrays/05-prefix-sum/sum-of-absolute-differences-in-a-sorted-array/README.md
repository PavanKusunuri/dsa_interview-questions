# Sum of Absolute Differences in a Sorted Array

**Difficulty:** Medium · **Source:** [LeetCode 1685](https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/)

## Problem

For each element, the total distance to all others in a sorted array.

## Example

```text
input:  [2, 3, 5]
output: [4, 3, 5]
```

## Approach

Smaller values contribute `x * i - left sum`, larger ones `right sum - x * count`.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
