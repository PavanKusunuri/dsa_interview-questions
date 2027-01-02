# Smallest Subarray to Sort in Every Sliding Window

**Difficulty:** Medium · **Source:** [LeetCode 3555](https://leetcode.com/problems/smallest-subarray-to-sort-in-every-sliding-window/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

For each window of size `k`, return the length of the shortest part to sort so the whole window becomes sorted.

## Example

```text
input:  [1, 3, 2, 4, 5], 3
output: [2, 2, 0]
```

## Approach

The part ends at the **last element below the running maximum** and starts at the first above the running minimum from the right.

## Complexity

- Time: O(nk)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
