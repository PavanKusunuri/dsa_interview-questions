# Advantage Shuffle

**Difficulty:** Medium · **Source:** [LeetCode 870](https://leetcode.com/problems/advantage-shuffle/)

## Problem

Permute `nums1` to beat `nums2` in as many positions as possible.

## Example

```text
input:  [2, 7, 11, 15], [1, 10, 4, 11]
output: [2, 11, 7, 15]
```

## Approach

Handle the opponent's values from the largest: beat it with your **largest** if you can, else throw away your **smallest**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
