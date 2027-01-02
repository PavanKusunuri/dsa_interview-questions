# Reverse Subarray To Maximize Array Value

**Difficulty:** Hard · **Source:** [LeetCode 1330](https://leetcode.com/problems/reverse-subarray-to-maximize-array-value/)

## Problem

Maximise the sum of adjacent differences by reversing one subarray.

## Example

```text
input:  [2, 3, 1, 5, 4]
output: 10
```

## Approach

Reversing changes only two edges. Either one edge is at an **array end**, or the gain is `2 * (largest pair minimum - smallest pair maximum)`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
