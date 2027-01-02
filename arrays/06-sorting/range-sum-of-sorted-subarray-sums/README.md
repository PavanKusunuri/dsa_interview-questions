# Range Sum of Sorted Subarray Sums

**Difficulty:** Medium · **Source:** [LeetCode 1508](https://leetcode.com/problems/range-sum-of-sorted-subarray-sums/)

## Problem

Sum a slice of the sorted list of all subarray sums.

## Example

```text
input:  [1, 2, 3, 4], 4, 1, 5
output: 13
```

## Approach

With `n` up to 1000, **generate all sums and sort** them.

## Complexity

- Time: O(n^2 log n)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
