# Number of Pairs Satisfying Inequality

**Difficulty:** Hard · **Source:** [LeetCode 2426](https://leetcode.com/problems/number-of-pairs-satisfying-inequality/)

## Problem

Count pairs `i < j` satisfying a difference inequality.

## Example

```text
input:  [3, 2, 5], [2, 2, 1], 1
output: 3
```

## Approach

With `d = nums1 - nums2`, count earlier `d` values **at most `d[j] + diff`** in a Fenwick tree.

## Complexity

- Time: O(n log range)
- Space: O(range)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
