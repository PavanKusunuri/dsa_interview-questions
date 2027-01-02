# Find Anagram Mappings

**Difficulty:** Easy · **Source:** [LeetCode 760](https://leetcode.com/problems/find-anagram-mappings/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

`nums2` is a shuffle of `nums1`. Return, for each element of `nums1`, an index where it appears in `nums2`.

## Example

```text
input:  [12, 28, 46, 32, 50], [50, 12, 32, 46, 28]
output: [1, 4, 3, 2, 0]   (other answers may also be valid)
```

## Approach

Map **each value to an index** in `nums2`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
