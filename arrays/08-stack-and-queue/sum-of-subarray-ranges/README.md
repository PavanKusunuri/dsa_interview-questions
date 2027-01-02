# Sum of Subarray Ranges

**Difficulty:** Medium · **Source:** [LeetCode 2104](https://leetcode.com/problems/sum-of-subarray-ranges/)

## Problem

Sum of (maximum minus minimum) over all subarrays.

## Example

```text
input:  [1, 2, 3]
output: 4
```

## Approach

Use a **monotonic stack** to count how often each element is the maximum, and negate the array for the minimum.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
