# Maximum Good Subarray Sum

**Difficulty:** Medium · **Source:** [LeetCode 3026](https://leetcode.com/problems/maximum-good-subarray-sum/)

## Problem

Largest sum of a subarray whose ends differ by exactly `k`.

## Example

```text
input:  [1, 2, 3, 4, 5, 6], 1
output: 11
```

## Approach

For each value remember the **smallest prefix sum before it**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
