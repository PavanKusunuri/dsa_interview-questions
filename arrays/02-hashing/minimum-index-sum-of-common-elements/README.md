# Minimum Index Sum of Common Elements

**Difficulty:** Medium · **Source:** [LeetCode 3682](https://leetcode.com/problems/minimum-index-sum-of-common-elements/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the smallest `i + j` with `nums1[i] == nums2[j]`, or `-1`.

## Example

```text
input:  [3, 2, 1], [1, 3, 1]
output: 1
```

## Approach

Remember the **first index of each value** in the first array.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
