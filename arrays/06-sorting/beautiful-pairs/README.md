# Beautiful Pairs

**Difficulty:** Hard · **Source:** [LeetCode 2613](https://leetcode.com/problems/beautiful-pairs/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the index pair `[i, j]` minimising `|nums1[i]-nums1[j]| + |nums2[i]-nums2[j]|`, lexicographically smallest on ties.

## Example

```text
input:  [1, 2, 3, 2, 4], [2, 3, 1, 2, 3]
output: [0, 3]
```

## Approach

**Closest pair** under Manhattan distance by divide and conquer over the points sorted by x.

## Complexity

- Time: O(n log^2 n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
