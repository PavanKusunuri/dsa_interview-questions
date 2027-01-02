# Maximum Sum Circular Subarray

**Difficulty:** Medium · **Source:** [LeetCode 918](https://leetcode.com/problems/maximum-sum-circular-subarray/)

## Problem

Largest subarray sum when the array is circular.

## Example

```text
input:  [1, -2, 3, -2]
output: 3
```

## Approach

Either a normal **maximum subarray**, or the total minus the **minimum subarray** (the wrapping case).

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
