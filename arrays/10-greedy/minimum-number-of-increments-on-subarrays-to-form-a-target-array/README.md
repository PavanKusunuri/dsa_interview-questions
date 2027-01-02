# Minimum Number of Increments on Subarrays to Form a Target Array

**Difficulty:** Hard · **Source:** [LeetCode 1526](https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/)

## Problem

Fewest subarray increments needed to build the target from zeros.

## Example

```text
input:  [1, 2, 3, 2, 1]
output: 3
```

## Approach

Every **rise over the previous element** needs that many new operations.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
