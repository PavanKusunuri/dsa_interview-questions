# Split Array Into Maximum Number of Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 2871](https://leetcode.com/problems/split-array-into-maximum-number-of-subarrays/)

## Problem

Most pieces in a split whose sum of piece ANDs is as small as possible.

## Example

```text
input:  [1, 0, 2, 0, 1, 2]
output: 3
```

## Approach

If the total AND is non-zero keep one piece; else **cut as soon as the running AND hits zero**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
