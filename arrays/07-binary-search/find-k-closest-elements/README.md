# Find K Closest Elements

**Difficulty:** Medium · **Source:** [LeetCode 658](https://leetcode.com/problems/find-k-closest-elements/)

## Problem

Return the `k` values of a sorted array closest to `x`, in order.

## Example

```text
input:  [1, 2, 3, 4, 5], 4, 3
output: [1, 2, 3, 4]
```

## Approach

The answer is a window of size `k`. **Binary search its left edge**, comparing the element leaving with the one entering.

## Complexity

- Time: O(log n + k)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
