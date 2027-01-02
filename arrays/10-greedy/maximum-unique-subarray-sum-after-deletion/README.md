# Maximum Unique Subarray Sum After Deletion

**Difficulty:** Easy · **Source:** [LeetCode 3487](https://leetcode.com/problems/maximum-unique-subarray-sum-after-deletion/)

## Problem

Best unique-element sum after deleting any elements.

## Example

```text
input:  [1, 2, 3, 4, 5]
output: 15
```

## Approach

Take **each distinct positive value once**; if none is positive, the maximum.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
