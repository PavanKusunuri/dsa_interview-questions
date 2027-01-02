# Maximum Subarray Sum with One Deletion

**Difficulty:** Medium · **Source:** [LeetCode 1186](https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/)

## Problem

Largest subarray sum when one element may be deleted.

## Example

```text
input:  [1, -2, 0, 3]
output: 4
```

## Approach

Keep two running maxima: ending here **with no deletion** and **with one deletion**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
