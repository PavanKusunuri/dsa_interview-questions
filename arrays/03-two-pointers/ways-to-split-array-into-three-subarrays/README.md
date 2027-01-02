# Ways to Split Array Into Three Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 1712](https://leetcode.com/problems/ways-to-split-array-into-three-subarrays/)

## Problem

Count three-part splits with non-decreasing part sums.

## Example

```text
input:  [1, 1, 1]
output: 1
```

## Approach

For each end of the left part, the valid ends of the middle form a **range that only moves right**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
