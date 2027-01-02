# Maximum Sum of Two Non-Overlapping Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 1031](https://leetcode.com/problems/maximum-sum-of-two-non-overlapping-subarrays/)

## Problem

Largest total of two non-overlapping subarrays of given lengths.

## Example

```text
input:  [0, 6, 5, 2, 2, 5, 1, 9, 4], 1, 2
output: 20
```

## Approach

Try both orders: slide the second window while keeping the **best first window before it**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
