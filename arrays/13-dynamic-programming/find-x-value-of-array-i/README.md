# Find X Value of Array I

**Difficulty:** Medium · **Source:** [LeetCode 3524](https://leetcode.com/problems/find-x-value-of-array-i/)

## Problem

Count subarrays by the remainder of their product.

## Example

```text
input:  [1, 2, 3, 4, 5], 3
output: [9, 2, 4]
```

## Approach

Keep the **count of each remainder** among subarrays ending here.

## Complexity

- Time: O(nk)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
