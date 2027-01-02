# Number of Centered Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 3804](https://leetcode.com/problems/number-of-centered-subarrays/)

## Problem

Count subarrays whose sum equals one of their own elements.

## Example

```text
input:  [-1, 1, 0]
output: 5
```

## Approach

**Extend from every start**, keeping the running sum and a set of elements.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
