# Adjacent Swaps to Reach the K-th Larger Number

**Difficulty:** Medium · **Source:** [LeetCode 1850](https://leetcode.com/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/)

## Problem

Find the `k`-th next permutation of the digits, then count the adjacent swaps needed to reach it.

## Example

```text
input:  "5489355142", 4
output: 2
```

## Approach

Apply next-permutation `k` times. Then for each position bubble the needed digit forward, taking the **nearest** equal one.

## Complexity

- Time: O(n * k + n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
