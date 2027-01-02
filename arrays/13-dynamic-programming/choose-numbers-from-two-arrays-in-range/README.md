# Choose Numbers From Two Arrays in Range

**Difficulty:** Hard · **Source:** [LeetCode 2143](https://leetcode.com/problems/choose-numbers-from-two-arrays-in-range/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A range `[l, r]` is balanced if choosing `nums1[i]` or `nums2[i]` at each index can make the two chosen totals equal. Count the balanced (range, choice) combinations modulo `10^9 + 7`.

## Example

```text
input:  [1, 2, 5], [2, 6, 3]
output: 3
```

## Approach

DP over the **difference** of the totals, starting a new range at every index.

## Complexity

- Time: O(n * S)
- Space: O(S)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
