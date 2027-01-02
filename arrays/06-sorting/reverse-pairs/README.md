# Reverse Pairs

**Difficulty:** Hard · **Source:** [LeetCode 493](https://leetcode.com/problems/reverse-pairs/)

## Problem

Count pairs `i < j` with `nums[i] > 2 * nums[j]`.

## Example

```text
input:  [1, 3, 2, 3, 1]
output: 2
```

## Approach

Count across the two sorted halves during **merge sort**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
